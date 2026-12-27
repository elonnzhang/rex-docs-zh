---
title: "服务端 API 方法"
canonical_url: https://www.superlogical.com/rex/docs/reference/api
---

# 服务端 API 方法

本页列出了控制 API 中的所有方法。有关调用方式，请参阅[服务端 API](/automate/server-api)。任何标记为 [Snapshot](/linux/installation#channels) 的内容均位于 snapshot 通道，尚未进入 preview。

<div class="reference-page methods" hidden></div>

## block

### `block.close`

关闭一个区块并终止其中运行的程序。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 包含该区块的会话。 |
| `block_id` |  | 要关闭的区块。可以是已分离的区块。传入此字段或 `window_id`，不要同时传入。 |
| `window_id` |  | 要关闭其当前聚焦区块的窗口。不必是活动窗口。传入此字段或 `block_id`，不要同时传入。 |
| `keep_last` |  | 若为 true，则当它是窗口中（包括浮动层在内）最后一个区块时直接失败而不是关闭它。对已分离区块无效。 |
| `undoable_for_secs` |  | 保留该区块的秒数，以便调用方客户端使用 `client.undo_close` 将其恢复。当用户手动关闭区块时传入此值。设为 0 或省略时会立即关闭。无论请求多少秒，服务端最多保留 600 秒。仅对附加到该会话的客户端，以及位于窗口中且已启动的区块生效。 |

请恰好传入 `block_id` 和 `window_id` 中的一个。同时传入或都不传会导致调用失败，并返回 `bad_request`。

区块关闭时，服务端会发送 `reason` 为 `request` 的 `block_closed` 事件。如果它是所在窗口的最后一个区块，窗口也会一并关闭，服务端会发送 `window_closed` 事件。

如果 `undoable_for_secs` 大于零，且调用方是附加到该会话的客户端，服务端会将该区块从所有窗口中移除但保持其继续运行，最多保留指定的秒数（上限 600 秒），以便 `client.undo_close` 将其放回。视图会立即更新，而 `block_closed` 事件仅在该区块被真正释放时才会到达。不在任何窗口中或仍在启动中的区块仍会立即关闭。

如果 `keep_last` 为 true，且该区块是所在窗口中（包括浮动层中的区块）仅剩的区块，调用会失败并返回 `bad_request`，不会关闭任何内容。

如果该区块的创建器仍在放置它，调用会立即返回，区块会在放置完成后关闭。

在同一条连接上，`block.close` 会等待此前可能改变焦点的请求（例如 `session.new_split` 和 `session.focus_block`）完成后再执行。因此按 `window_id` 关闭时，关闭的是这些请求最终聚焦的区块。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `block_id` 或 `window_id` 指定的对象不在该会话中，或该窗口没有聚焦区块，则会失败并返回 `not_found`。

### `block.event`

向区块发送输入事件，例如按键或粘贴。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 包含该区块的会话。 |
| `block_id` | 是 | 要接收该事件的区块。 |
| `event` | 是 | 要发送的事件：其类型（例如 `paste`）及载荷。 |

客户端只能发送 `key`、`paste`、`mouse`、`wheel` 和 `focus` 事件。所有其他事件类型仅由服务端发送。`paste` 事件的 `payload` 为 `{"text": "..."}`，`focus` 事件的 `payload` 为 `{"action": "in"}` 或 `{"action": "out"}`。

粘贴是否会提交取决于程序本身。如果程序启用了括号粘贴模式（bracketed paste），文本会被包裹在标记中送达，换行符保留在文本内；否则每个换行符都会变成回车符，从而提交该行。如需在任何情况下都一步完成粘贴并提交，请通过 `block.method` 调用终端的 `input` 方法，参数为 `{"parts": [{"paste": "echo hello"}, {"key": "enter"}]}`。先发 paste 事件再发 key 事件需要两次调用，期间可能混入其他输入。

绑定到按键的 Lua 函数不会收到此事件。如需让它们优先处理按键，请改用 `client.key`。

`key` 事件会执行该区块绑定到此按键的操作，与 `client.key` 相同。

在同一条连接上，`block.event` 调用会与 `client.key` 按顺序逐个执行，以确保区块按你发送的顺序接收事件。

调用在区块收到事件后即返回，此时区块可能尚未完成对该事件的处理。

如果缺少 `event` 或其 `payload` 的结构与其类型不匹配，调用会失败并返回 `bad_request`。如果 `event.type` 为空、指定了仅由服务端发送的事件，或指定了此服务端不认识的事件，也会失败并返回 `bad_request`。

如果会话不存在，调用会失败并返回 `session_not_found`；如果 `block_id` 指定的区块不在该会话中，则会失败并返回 `not_found`。

### `block.method`

调用区块提供的方法并返回其结果。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 包含该区块的会话。 |
| `block_id` | 是 | 要调用方法的区块。 |
| `method` | 是 | 区块方法的短名称，例如 `write` 或 `format`。 |
| `args` |  | 区块方法自身的参数。省略等价于空对象。 |

请在 `method` 中传入区块方法的短名称，例如 `write`。`help.all` 会在 `block_types` 下按创建器列出区块提供的所有方法，以及每个方法的 `args_schema` 和 `output_schema`。

每个区块方法也可以使用完整名称（例如 `com.superlogical.terminal.write`）直接调用，使用相同的 `session_id`、`block_id` 和 `args`。完整名称指定了区块的创建器，因此该调用仅适用于由该创建器创建的区块；在其他区块上调用会失败并返回 `conflict`。

返回结果为该区块方法自身的结果，具体结构由其 `output_schema` 描述。`block.method` 本身没有结果模式。

`block.method` 不会等待同一条连接上的先前请求，并且可以与 `client.key` 并发执行。如果调用依赖先前的请求，请先等待该请求的回复。如需让区块方法与 `client.key` 按顺序执行（例如从按键绑定中调用），请使用 `client.action`。

如果缺少 `block_id`，调用会失败并返回 `bad_request`。如果会话不存在，会失败并返回 `session_not_found`。如果 `block_id` 指定的区块不在该会话中，会失败并返回 `not_found`；如果该区块没有名为 `method` 的方法，会失败并返回 `method_not_found`。如果 `args` 缺少必填字段或某个值的类型不正确，会失败并返回 `bad_request`。

## block_creator

### `block_creator.list`

列出服务端可用于创建区块的创建器及其变体（flavor）。

创建器按 `name` 排序。

要创建区块，请将某个变体的 `flavor` 传给 `session.new_block` 或布局中的 `block` 节点，并传入符合其 `options_schema` 的 `options`。

`api.methods` 列出了该创建器创建的每个区块都提供的方法。请以 `<creator>.<method>` 形式调用（例如 `com.superlogical.terminal.title`），并传入 `session_id`、`block_id`，以及位于 `args` 下的参数。

方法的 `actions` 是用户可对区块执行的操作，例如在 Rex.app 的命令面板中选择某项或按下某个按键。执行某项操作时会使用该操作的 `args` 调用对应方法；这些 `args` 是固定值，而不像 `client.keymap` 为操作列出的 `args` 那样是模式（schema）。

由区块插件提供的创建器会在 `plugin` 中列出插件名称。当插件不可用时，该创建器仍会留在列表中，并带有说明原因的 `availability`（例如 `plugin_crashed`），此时用它创建区块会失败并返回 `block_unavailable`。Rex 内置的创建器不含这两个字段。

此列表可能在服务端运行期间发生变化。每当变化时，所有已连接的客户端都会收到包含新 `generation` 的 `block_creators_changed` 事件。当该编号大于你当前持有的编号时，以及每次重新连接后，请再次调用此方法。

## client

### `client.action`

以当前客户端身份执行配置文件或区块中定义的操作。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `action` | 是 | 操作的完整名称，例如 `dev_layout` 或 `com.superlogical.terminal.reset`。`client.keymap` 会列出这些名称。 |
| `args` |  | 操作的参数，为 JSON 对象。无参数时请省略，对于具有固定参数的区块操作也必须省略。如果缺少区块操作所需的参数，区块可以向用户询问这些参数。 |
| `origin` |  | 触发该请求的来源：`key`、`palette` 或 `api`（默认）。操作通过 `ctx.origin` 读取它。其他值视为 `api`，但传入 `script` 会导致调用失败并返回 `bad_request`。 |
| `session_id` |  | 该操作作用的会话。对于区块操作为必填项。配置文件操作可省略，此时没有默认会话。 |
| `block_id` |  | 该操作作用的区块。除非设置了 `server`，否则默认为该会话当前聚焦的区块。需要同时传入 `session_id`。 |
| `servers` |  | 当前客户端连接的其他服务端，配置文件操作可通过 `rex.server(name)` 调用它们。不要列出当前接收此请求的服务端。 |
| `server` |  | `servers` 中包含 `session_id` 和 `block_id` 的服务端名称。当它们位于接收此请求的服务端上时请省略。 |

`action` 决定要运行的内容。不含点号的名称（例如 `dev_layout`）是配置文件通过 `rex.action` 定义的操作；包含点号的名称（例如 `com.superlogical.terminal.reset`）是区块的操作或方法，以其创建器命名。`client.keymap` 会在 `actions` 中列出所有名称。

区块方法（例如 `com.superlogical.terminal.write`）从 `args` 获取参数；自身不带参数的操作（例如 `com.superlogical.fs.rename`）也是如此。

如果区块操作具有固定参数，传入其他参数的请求会失败并返回 `bad_request`，请改用其方法名称。如果向对应方法不接受参数的操作（例如 `com.superlogical.terminal.reset`）传入参数，请求同样会失败。

如果区块操作请求省略了该操作所需的参数，区块可以向用户询问这些参数。例如，`com.superlogical.fs.rename` 会打开一个文本输入框用于输入新名称。回复不会等待用户输入。如果希望改为返回错误，请使用 `block.method`。

如果 `args` 不是对象，调用会失败并返回 `bad_request`。`null` 等价于省略。

客户端自身的操作（例如 `pane.split`）在客户端内运行，无法发送到此处。请求此类操作或任何服务端不认识的名称都会失败并返回 `not_found`。

在每条连接上，`client.key`、`client.action`、`block.event` 以及改变焦点或布局的方法会按到达顺序逐个执行。对于绑定到按键的操作，请使用此方法而非直接按名称调用区块方法（如 `com.superlogical.terminal.write`），以确保该操作在此前输入的按键之后生效。

设置 `session_id` 时，连接必须已通过 `session.attach`、`session.bootstrap` 或 `session.attach_all` 附加到该会话，否则调用会失败并返回 `conflict`。如果 `session_id` 不对应任何会话，调用会失败并返回 `session_not_found`。当设置了 `server` 时，不执行这两项检查。

调用任何区块操作或方法时，以及传入 `block_id` 时，都必须传入 `session_id`，否则调用会失败并返回 `bad_request`。区块操作或方法会作用于 `block_id`；若省略则作用于会话当前聚焦的区块。如果会话没有聚焦区块，调用会失败并返回 `conflict`。

如果该区块不属于该操作或方法对应的类型，调用会失败并返回 `conflict`。如果 `block_id` 指定的区块不在该会话中，会失败并返回 `not_found`。

配置文件操作可以省略 `session_id`，此时它没有 `ctx.session_id`，其中的 `rex.session` 调用也没有默认会话。传入 `session_id` 时，它会将 `block_id` 或当前聚焦区块视为 `ctx.block_id`。

如果 `origin` 为 `script`，调用会失败并返回 `bad_request`，因为只有 `rex.invoke` 可以报告该来源。

配置文件操作最多可运行 30 秒，包含等待其他服务端的时间。超时会导致调用失败并返回 `timeout`。如果配置文件在操作运行期间重新加载，调用会失败并返回 `conflict`。

如果配置文件操作抛出错误，调用会失败，错误消息会以出错位置开头，例如 `init.lua:4: attempt to index a nil value`。无论操作以何种方式失败，其中的部分代码可能已经执行。

`servers` 中的每一项都需要唯一的非空 `name` 和非空 `id`，且 `server` 必须是其中之一，否则调用会失败并返回 `bad_request`。服务端不会解析这两个值。

当会话属于 `servers` 中的某个服务端时请设置 `server`。此时 ID 会不经检查直接传给操作，也不会自动填充聚焦区块，因此请自行传入 `block_id`。该操作中的 `rex.session`、`rex.block.call` 和 `rex.call` 调用都会发送到该服务端。

设置 `server` 时，任何包含点号的操作名称都会失败并返回 `bad_request`，因为区块操作必须在托管该区块的服务端上运行。请改为直接发送到那个服务端。

当操作调用另一个服务端时，此连接会收到一个 `client_call_requested` 事件。请在目标服务端执行该调用，并使用 `client.reply` 报告结果。如果 10 秒内没有回复，或者回复为错误，则操作中的该次调用会失败，操作本身继续运行。

### `client.inspect`

获取某个已连接客户端的详细信息，包括它提供的操作。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `client_id` | 是 | 要查看详情的客户端。可以是任意客户端，不限于调用方本身。 |

如果缺少 `client_id` 或它不是有效的客户端 ID，调用会失败并返回 `bad_request`。如果它不对应任何已连接的客户端（包括已断开的客户端），调用会失败并返回 `not_found`。

要请求客户端执行 `actions` 中的某项操作，请调用 `client.perform`。

### `client.key`

向区块发送按键，并让 Lua 按键绑定优先处理。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 输入按键所在的会话。 |
| `key` | 是 | 键盘报告的按键事件。 |
| `block_id` |  | 要发送按键的区块。默认为会话当前聚焦的区块。 |
| `prefix` |  | 当 `key` 结束一个按键序列时，此前按下的按键（按顺序）。例如先按 `ctrl+b` 再按 `x`，请将 `x` 作为 `key`、`ctrl+b` 放在此处。 |

连接必须已通过 `session.attach`、`session.bootstrap` 或 `session.attach_all` 附加到 `session_id`，否则调用会失败并返回 `conflict`。如果 `session_id` 不对应任何会话，调用会失败并返回 `session_not_found`。

未传入 `block_id` 时，按键会发送到会话当前聚焦的区块。服务端在任何 Lua 函数运行前只读取一次聚焦区块，因此移动焦点的函数不会改变此按键的目标。无论哪种情况，Lua 函数都会在 `ctx.block_id` 中看到该目标区块。

在每条连接上，`client.key`、`client.action`、`block.event` 以及改变焦点或布局的方法会按到达顺序逐个执行，以保证按键顺序与发送顺序一致。

如果用户将此精确按键绑定到了该类型区块的某个操作（例如 `com.superlogical.fs.rename`），按键会直接送达区块，任何 Lua 函数都不会看到它。其他按键会先交给当前客户端脚本中绑定到此按键的 Lua 函数，再交给配置文件中的 Lua 函数；如果都没有接管该按键，则送达区块。

送达区块的按键会执行该区块绑定到它的操作。服务端会在本连接的最近一次 `client.keymap` 请求、当前客户端脚本、配置文件以及区块默认按键中查找绑定。打开了文本输入框的区块也可以直接将该按键作为文本输入处理。

如果按键调用了区块的方法，本调用会等待该方法返回。如果该方法失败，本调用会以相同的错误失败。

只有绑定到 Lua 函数的按键才会送达 Lua，且仅在按下或重复触发时送达；其他所有按键都会跳过 Lua。`client.keymap` 会将这些按键报告为 `client.key.forward` 的绑定。

如果没有 Lua 函数接管该按键且会话没有聚焦区块，按键会被丢弃。调用仍会成功，但 `handled` 为 false。

发送按键序列时，请等到序列输入完成后，再将最后一个按键作为 `key`、前面的按键放入 `prefix`（例如 `["ctrl+b"]`）一并发送。服务端不会在请求之间记住按键状态。

带 `prefix` 的按键只会送达绑定到该精确序列的函数，并且总是优先于区块自身的绑定。不带 `prefix` 的按键只会送达绑定到该单个按键的函数。

如果没有函数接管按键序列，只有 `key` 会继续送达区块；`prefix` 中的按键绝不会送达区块。

绑定到按键的 Lua 函数最多可运行 5 秒。如果它抛出错误或超时，调用会失败且按键不会送达区块。

如果 `prefix` 中的某个元素不是服务端可识别的按键，调用会失败并返回 `bad_request`，错误消息会指明该元素。

如果没有 Lua 函数接管该按键，且 `block_id` 指定的区块不在该会话中，调用会失败并返回 `not_found`。

### `client.keymap`

获取此客户端每个按键对应的功能。结果会合并客户端自身的绑定、配置文件以及该客户端的 Lua 脚本。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `actions` |  | 客户端自行执行的操作列表。省略可跳过对未知操作和错误参数的检查。服务端会保留该列表供 `client.inspect` 和 `client.perform` 使用。 |
| `server_actions` |  | 响应中列出哪些服务端操作：`all`（默认）、`configured`（仅配置文件中的）或 `none`。未知值视为 `all`。 |
| `defaults` |  | 客户端内置的绑定层，优先级从低到高排列。它们位于配置文件之下。仅出现在其中的问题不会被报告，因为用户无法编辑它们。 |
| `overrides` |  | 用户在客户端中录制的快捷键层，优先级从低到高排列。它们位于配置文件和当前客户端脚本之上。其中的问题会作为警告返回。 |

绑定按层叠放，从底到顶依次为：你的 `defaults`、账号的配置文件、当前客户端通过 `client.set_script` 加载的脚本、你的 `overrides`。

每个层的 `name` 会成为其绑定和相关警告中的 `source`。如果名称为空、包含冒号，或与任一列表中的其他层重名，调用会失败并返回 `bad_request`。

键位映射始终属于调用方客户端。`client_id` 是可选的，但如果传入则必须指向调用方客户端，否则调用会失败并返回 `bad_request`。旧版服务端接受的顶层 `bindings` 列表也会导致 `bad_request`，请改用 `defaults` 中的层来发送这些绑定。

按键序列（例如先按 `ctrl+b` 再按 `c`）在 `keys` 中表示为 `["ctrl+b", "c"]`。配置文件中写作 `ctrl+b>c`，但结果中总是分开列出各按键。服务端不会拆分 `ctrl+b>c` 这样的元素，而是将其视为无法识别的按键。

服务端能识别的按键会以标准拼写返回。`cmd+d` 和 `cmd+[KeyD]` 仍然是不同的按键：前者跟随键盘布局，后者指代物理按键。

服务端无法识别的按键拼写会在两个列表中原样保留，以便较新的客户端保留自己的按键。只有使用相同拼写的移除操作才能将其移除。包含此类按键的序列也会以相同方式保留。

按键序列位于其首个按键的栈上，按顺序排在该按键的其他绑定之间。如果客户端可执行的最高优先级绑定是一个序列，客户端需等待下一个按键。服务端不会在按键间保存状态，因此等待由客户端负责。

绑定到 Lua 函数的按键（无论位于配置文件还是当前客户端脚本中）会作为 `client.key.forward` 的绑定返回。要执行它，请将该按键发送给 `client.key`。请将其视为始终可用：该按键上位于它下方的绑定永远不会运行，即使没有函数接管该按键也是如此。

对于绑定到函数的序列，请将其最后一个按键连同前面按键构成的 `prefix` 发送给 `client.key`。该绑定仅针对该精确序列终止栈，因此以同一按键开头的其他序列仍可正常工作。

一个按键不能同时执行自身绑定又作为序列的开头，因此两者中优先级较高者胜出。服务端会保留两者，并为每个按键添加一条警告，包含无法执行的绑定的 `source`、`action` 和 `key`。即使无法执行的绑定位于 `defaults` 中，只要压在它上面的绑定不在 `defaults` 中，服务端也会发出警告。

移除操作按完整按键序列匹配。移除 `["ctrl+b"]` 会保留所有以 `ctrl+b` 开头的序列；移除 `["ctrl+b", "c"]` 会保留 `ctrl+b`。

没有实际移除任何内容的移除操作会产生警告，除非它位于 `defaults` 中、指定了服务端无法识别的按键，或在某个模式中屏蔽按键。

带 `mode` 的绑定或移除操作属于该模式——即仅在模式激活时客户端才使用的一组绑定。如果模式名称包含小写字母、数字、`_` 和 `-` 以外的字符，或为 `root`，调用会失败并返回 `bad_request`。

模式中的绑定会像其他绑定一样叠放和检查。模式中的按键绝不会隐藏模式外的同一按键，移除操作也只影响其自身所属的模式。配置文件中将模式中的按键写作 `resize/left`。

只要任一层在某模式中绑定了按键、屏蔽了按键，或使用 `rex.mode` 声明了该模式，`modes` 就会列出它。

模式中未指定 `action` 的移除操作总是会屏蔽其按键，因此无论是否实际移除了绑定，该按键都会被列入该模式的 `blocked` 中。指定了 `action` 的移除操作绝不会屏蔽按键。

带有 `mode` 但不含 `keys` 的移除操作会移除整个模式，包括其在下层中的绑定、已屏蔽按键和声明。如果同时指定了 `action`，调用会失败并返回 `bad_request`。

在已移除模式之上的层中，如果重新绑定、屏蔽或声明了该模式中的按键，该模式会被重新带回，且仅包含该层及以上层的内容；否则该模式不会出现在 `modes` 中。

客户端通过自身的 `client.mode.enter`、`client.mode.exit` 和 `client.mode.exit_all` 操作决定当前激活哪个模式。服务端不保存模式状态。

如果某个 `client.mode.enter` 绑定的 `name` 参数不是键位映射中的模式，或者某个已声明的模式中没有任何绑定，服务端会发出警告。

空请求会返回配置文件和当前客户端脚本的绑定，不检查未知操作或错误参数。

当 `actions` 非空时，服务端会在检查前加入自身的操作：配置文件用 `rex.action` 定义的操作、所有区块方法以及所有区块操作。绑定到这些操作不会被报告为未知。

参数错误的绑定会被保留，并附带警告。绑定到区块方法时，传入的参数必须符合该方法的输入模式（不传等价于 `{}`）。绑定到区块操作或没有输入模式的方法时，不得传入参数。有一个例外：如果区块操作与其方法同名，则带 `block_type` 的绑定可以传入符合该方法输入模式的参数。

绑定到配置文件操作时，如果该操作声明了 `args` 模式，参数必须与之匹配。客户端自身的操作不会被检查，因为客户端会自行检查其参数。

结果中的 `actions` 会先按定义顺序列出配置文件的操作，然后按创建器及方法名排序列出各创建器的方法和区块操作。它不会重复你传入的操作。

`actions` 中的区块方法没有 `title`，其 `args` 为它的输入模式。可以绑定它，但不要在菜单中显示。区块操作则有 `title` 而没有 `args`。

`server_actions` 只影响结果中 `actions` 的内容，不影响检查绑定时所对照的操作集合。

要在绑定旁边显示与其相关的诊断信息，请将其 `action`、`key` 和 `mode` 与绑定的对应字段匹配。

只要请求未变且 `config.instance_id` 和 `config.hash` 均匹配，客户端就可以继续复用缓存的结果。请在每次调用 `client.set_script` 后，以及每次收到 `hash` 与缓存不同的 `keymap_changed` 事件后重新调用此方法。

`config.hash` 覆盖服务端区块类型的操作与默认按键以及配置文件。如果插件改变了它们（例如新增了区块类型），你会收到 `keymap_changed` 事件。

如果在等待结果期间收到 `keymap_changed` 事件，请比较其 `hash` 与结果中的 `config.hash`。如果两者不同，结果可能已过期，请重新调用此方法。

### `client.list`

按连接顺序列出连接到服务端的客户端。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` |  | 仅列出通过 `session.attach` 或 `session.bootstrap` 附加到该会话的客户端。 |
| `kinds` |  | 仅列出属于这些类型的客户端，例如 `app`。未报告类型的客户端不匹配任何筛选条件。 |

不传参数时，结果会列出所有已连接的客户端，包括 `rex` CLI 等短期连接。

`session_id` 仅统计通过 `session.attach` 或 `session.bootstrap` 附加到该会话的客户端；仅调用过 `session.attach_all` 的连接不计入。任何客户端都可以使用此筛选条件，无论是否已附加。

在 `kinds` 中，此服务端不认识的类型视为 `other`。未报告类型的客户端不匹配任何筛选条件，甚至不匹配 `other`。

如果客户端连接意外中断而未正常关闭，该客户端会在列表中保留最多 60 秒，其 `connection_state` 为 `lost`，以便重新连接。未附加到任何会话且没有脚本的客户端会立即移除。

如需实时维护此列表，请使用 `event_scope` 为 `all` 调用 `session.attach_all`。该连接随后会收到 `client_joined`、`client_left` 和 `client_changed` 事件。

### `client.perform`

请求另一个客户端执行其某项操作并等待其回复。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `client_id` | 是 | 要请求的客户端。如需按标签查找，请将 `kinds` 设为 `client` 并调用 `target.resolve`。 |
| `action` | 是 | 该客户端声明的操作名称，例如 `pane.split`。`client.inspect` 会列出它们。最多 256 字节。 |
| `args` |  | 操作的参数，为 JSON 对象。无参数时请省略。 |
| `origin` |  | 触发该请求的来源，例如 `key`、`palette`、`api` 或 `cli`。客户端会原样收到它。为空表示 `api`。 |
| `session_id` |  | 该操作作用的会话（如有）。服务端不作检查，直接传给客户端。 |
| `block_id` |  | 要替代客户端当前聚焦区块进行操作的区块（如有）。服务端不作检查，直接传给客户端。 |
| `timeout_ms` |  | 请求发送给客户端后等待回复的时长（毫秒）。默认为 10000，超过 30000 的值按 30000 计算。 |

服务端会向目标客户端发送 `client_perform_requested` 事件，并等待它使用 `client.reply` 回复。

服务端会根据请求到达的连接告知目标客户端是哪个客户端发起的请求，因此客户端无法冒充其他客户端。

调用方连接无需附加到 `session_id`，因为服务端只是将该字段转发给目标客户端。

发往同一客户端的请求会排队，客户端按到达顺序逐个回复。`timeout_ms` 从请求到达队首时开始计时。

缺少 `client_id` 或 `action`、`action` 超过 256 字节、`timeout_ms` 为负，或者 `args` 不是对象或不符合该操作的模式，都会导致调用失败并返回 `bad_request`。如果 `client_id` 不对应任何已连接的客户端，会失败并返回 `not_found`。

如果该客户端已列出其操作且 `action` 不在其中，调用会失败并返回 `not_supported`。未列出任何操作的客户端仍会收到请求，它可以自行回复 `not_supported`。

拒绝执行的客户端会回复 `refused`，本调用会以该错误码和说明原因的消息失败。

如果客户端正在重新连接、已有 16 个请求在排队等待它，或在请求等待期间断开连接，调用会失败并返回 `client_unavailable`。

如果客户端未能及时回复，调用会失败并返回 `timeout`。服务端不会通知客户端取消，因此它之后仍可能执行该操作。

当请求结束时，服务端会向以 `event_scope` 为 `all` 调用了 `session.attach_all` 的连接发送包含结果的 `client_performed` 事件。指定了不存在客户端的请求不会发送事件。

### `client.reply`

回复 `client_call_requested`、`client_perform_requested` 或 `client_prompt_requested` 事件。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `call_id` | 是 | 要回复的事件的 `call_id`。 |
| `result` |  | 调用的结果、操作的返回值或提示的回答。对于没有输出的调用或操作，请使用 `null`。对于提示，请发送提示结果：`text`、`ids` 或 `cancelled`。传入此字段或 `error`，不要同时传入。 |
| `error` |  | 调用失败、未执行操作或无法显示提示的原因。传入此字段或 `result`，不要同时传入。 |

`client_call_requested` 事件要求此客户端为仍在运行的 `client.action` 请求在另一个服务端上执行一次调用。即使调用失败，也要回复每一个此类事件。请使用该事件的 `call_id`，并在收到该事件的同一条连接上发送回复。

`client_perform_requested` 事件要求此客户端为另一个客户端的 `client.perform` 请求执行自身的一项操作。请以相同方式回复。`result` 为操作的返回值或 `null`。

`client_prompt_requested` 事件要求此客户端为调用了 `rex.ui` 的操作或调用了 `session.prompt` 的区块向用户显示提问。用户回答后请回复：输入文本时将 `result` 设为 `{"text": "..."}`，选择项目时设为 `{"ids": ["..."]}`，关闭提示时设为 `{"cancelled": true}`。提示不接受的结果（例如未提供的 ID）会导致调用失败并返回 `bad_request`，提示会继续等待。如果无法显示提示，请将 `error.code` 设为 `not_supported`。

当某个提示仍处于打开状态时，可能会收到另一个 `client_prompt_requested` 事件。你可以同时显示两者、保留新提示直到第一个提示关闭，或者将新提示回复为 `error.code` 设为 `conflict`。如果没有其他应用可以应答，脚本或区块会收到应用繁忙的提示。请不要为了腾出位置而关闭当前已打开的提示。

带有 `block_id` 的提示来自区块，原因是用户通过此客户端在该区块中执行了操作。其他客户端不会收到该提示。你可以自行决定提示的显示位置，例如紧邻该区块、在区块所在窗口内，或覆盖整个应用。如果你未显示该区块，可以回复 `not_supported`。

服务端会将不含 `block_id` 的提示发送给所有能够显示它的已连接应用，因此同一提示可能同时在多个设备上打开。首个回复（或取消）会在所有设备上结束该提示，其他应用随后会收到带各自 `call_id` 的 `client_prompt_ended` 事件。无论该事件的 `reason` 是什么，都请关闭提示。之后的回复会失败并返回 `not_found`。

同时传入 `result` 和 `error` 或都不传会导致失败并返回 `bad_request`。对于没有结果的调用，请发送 `"result": null`。

对于失败的调用，请使用另一个服务端返回的错误码和消息，或说明无法发起调用的原因。等待中的操作只能看到错误消息。

对于未执行的操作，请将 `error.code` 设为 `not_supported`、`refused` 或 `internal`。发起 `client.perform` 的客户端会原样收到该错误码。空的错误码会作为 `internal` 发送。

如果 `error.message` 超过 4096 字节，服务端会将其截断并以省略号（…）结尾，回复仍会被接受。

回复在到达时会立即执行，不会在当前连接先前的 `client.key` 和 `client.action` 请求后排队，因为正在等待该回复的 `client.action` 请求本身占着那个队列。

如果没有任何操作在等待该 `call_id`（包括已回复或已超时的调用），调用会失败并返回 `not_found`。

### `client.set_label`

设置或移除当前客户端的标签。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `label` | 是 | 要设置的标签，例如 `studio`。空字符串会移除标签。最多 64 字节，不得包含控制字符。 |

标签始终属于发送此请求的客户端。`client_id` 是可选的，但如果传入则必须指向该客户端，否则调用会失败并返回 `bad_request`。

服务端会在校验前去除 `label` 两端的空白字符，因此仅包含空格的标签会移除当前标签。

超过 64 字节、不是有效 UTF-8 或包含控制字符的标签会导致调用失败并返回 `bad_request`，错误消息会说明违反了哪条规则。

标签无需唯一。两个标签相同的客户端通过各自的 ID 区分。

标签仅供人阅读，服务端从不使用标签来决定客户端的权限。

当标签变化时，服务端会向以 `event_scope` 为 `all` 调用了 `session.attach_all` 的连接发送 `client_changed` 事件。

客户端也可以在连接时通过 `hello` 消息的 `client` 字段发送标签。规则相同，但服务端会修正标签而不是报错：超过 64 字节时会截断，其他无效情况则会丢弃。超过 256 字节的 `name` 或 `version` 也会被缩短。

### `client.set_script`

为当前客户端加载 Lua 脚本，替换此前加载的所有脚本。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `scripts` | 是 | 要加载的全部 Lua 源码，按顺序执行。它们会替换此前加载的所有脚本。空列表会卸载全部脚本。 |

脚本属于当前客户端，并应用于它附加到的所有会话。包含 `session_id` 的请求会失败并返回 `bad_request`。`client_id` 是可选的，但如果传入则必须指向调用方客户端，否则调用会失败并返回 `bad_request`。

如果脚本存在语法错误、抛出错误或加载耗时超过 5 秒，调用会失败并返回 `bad_request`，此前加载的脚本会继续运行。

如需查看脚本绑定到函数的所有按键和按键序列，请调用 `client.keymap`。它会将每一项报告为 `client.key.forward` 的绑定。

可送达脚本的按键在脚本加载时即已固定。脚本在运行期间后续绑定的函数，仅当该按键或序列在脚本加载时已有函数绑定时，才会收到按键。

成功的调用仍可能返回 `diagnostics`，甚至包含严重级别为 `error` 的项。错误标记了服务端跳过的脚本部分（例如绑定到无法识别的按键），其余脚本内容仍会加载。

加载脚本会改变当前客户端的键位映射，但不会发送 `keymap_changed` 事件。请在每次调用此方法后重新调用 `client.keymap`。

### `client.undo_close`

如果仍可撤销，重新打开当前客户端最近关闭的窗格、窗口或会话。

本调用会重新打开调用方在任意会话中最近一次仍可撤销的关闭操作。每个客户端在整个服务端范围内维护一条关闭历史，再次调用会继续重新打开更早的一项。不支持重做。

仅当关闭操作传入了大于零的 `undoable_for_secs` 时才能撤销。`block.close`、`session.close_window` 和 `session.destroy` 均接受该参数。用户手动关闭某项时请传入允许撤销的秒数，服务端最多保留 600 秒。未传入该参数的关闭操作无法撤销。

当已附加的客户端使用 `block.close` 关闭区块或使用 `session.close_window` 关闭窗口并传入 `undoable_for_secs` 时，服务端会将这些区块移出所有窗口并保持其继续运行，最多保留该时长，仅在真正释放区块时才发送 `block_closed`。离开会话会立即释放该客户端在该会话中保留的区块。

当已附加的客户端使用 `session.destroy` 销毁会话并传入 `undoable_for_secs` 时，服务端会将整个会话隐藏保留该时长。撤销该操作会以相同 ID 和原状在会话列表的原有位置恢复该会话。服务端会发送 `session_created` 事件，且除非它位于末尾，否则还会跟发 `session_moved` 事件。包括调用方在内没有任何客户端附加到该会话，其区块也没有所有者：请像新会话一样重新附加。调用方在销毁前该会话内原本可撤销的关闭操作仍可通过再次调用本方法来撤销，其他客户端的则会被释放。

区块会回到它们原来的位置，保留相同的区块、分栏、图层和窗口 ID，并归调用方所有。已关闭的窗口会回到窗口顺序中的原有位置。

对于附加到该会话的所有客户端，焦点会移回恢复的对象。重新打开的区块会成为其窗口的聚焦区块，其窗口会成为活动窗口，该处其他区块的放大状态会结束。重新打开的窗口会成为活动窗口，并保留原有的焦点和放大状态。恢复的会话会保留被销毁时的活动窗口和焦点。返回值会指明会话、窗口和区块以便客户端显示，并且该位置会成为调用方焦点历史中的最新一项。

关闭操作已通过 `block_closed` 结束了区块的数据流，请重新打开这些数据流。

如果没有可重新打开的内容，调用会失败并返回 `not_found`。`client_id` 是可选的，但如果传入则必须指向调用方客户端，否则调用会失败并返回 `bad_request`。

## data

### `data.connect`

获取用于打开区块数据连接的一次性票据。数据连接会流式传输区块内容的变化，例如终端输出。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 包含该区块的会话。连接必须已通过 `session.attach` 或 `session.bootstrap` 附加到该会话。 |
| `block_id` | 是 | 提供数据的区块。 |
| `data_ref_id` | 是 | 要打开的区块数据源名称，例如 `terminal`。 |
| `subprotocol` |  | 数据连接将使用的子协议，例如 `rex.data.terminal.v1`。若设置，票据仅对使用该子协议的连接有效。 |
| `channel_nonce` |  | 数据连接将使用的通道随机数，为 1 到 18446744073709551615 之间的十进制数字。省略则由服务端选取。将流转发给自己客户端的服务端应传入该客户端的随机数。 |

连接必须已通过 `session.attach` 或 `session.bootstrap` 附加到 `session_id`，仅调用 `session.attach_all` 是不够的。如果连接未附加，调用会失败并返回 `conflict`。

要使用该票据，请向服务端的 `/api/data` 打开 WebSocket 连接，并在 HELLO 消息中发送该票据。每张票据只能使用一次（即使握手失败），并在 `expires_in_ms` 后过期。

如果其他用户出示该票据，数据连接会收到 REJECT 原因 `0x01`，与未知票据相同。该票据随即失效，因此你自己的数据连接也无法再使用它。

服务端仅校验 `data_ref_id` 的格式是否正确。如果该区块没有该名称的数据源，服务端会在握手后以 WebSocket 状态码 `1008` 关闭数据连接。

请将 `subprotocol` 设为数据连接将使用的子协议，例如 `rex.data.terminal.v1`。这样服务端会在发送任何数据前，以 REJECT 原因 `0x07` 拒绝使用不同子协议的数据连接。

如果省略 `subprotocol`，区块会在握手后检查子协议，若不支持则以状态码 `1008` 关闭数据连接。

如果 `data_ref_id` 或 `subprotocol` 格式不正确，调用会失败并返回 `bad_request`；如果区块不在该会话中或不提供数据，会失败并返回 `not_found`。

## focus_history

### `focus_history.reverse`

`server.focus_history.reverse` 的旧名称，新代码应改为调用后者。两者功能完全相同。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` |  | 仅回退到此会话中的区块。客户端必须已附加到该会话。 |
| `not_session_id` |  | 仅回退到此会话以外会话中的区块。 |
| `window_id` |  | 仅回退到此窗口中的区块。 |
| `not_window_id` |  | 仅回退到此窗口以外窗口中的区块。 |
| `cursor` |  | 上一次结果返回的游标，用于从上次停止的位置继续向后回退。省略则从当前焦点处开始。 |

## help

### `help.all`

描述服务端提供的所有方法，包括区块方法。

结果包含两个列表。`methods` 描述每个方法及其参数、结果、示例和说明。`block_types` 列出每个其区块提供方法的创建器，及其变体和这些方法。

结果描述的是你所连接的服务端，因此始终与该服务端的版本匹配。

通过 HTTP 访问时，`GET /api/help` 会返回相同文档并附加 `http` 字段，而 `/llms.txt` 会以 Markdown 形式展示。

## hosts

### `hosts.list`

列出服务端的主机列表：即你通过标签连接的其他 Rex 服务端。

每个 Rex 服务端都维护一份主机列表。你的每台设备都从其用作主服务端的那一台读取主机列表，因此所有设备看到的列表相同。

列表中包含服务端配置文件中用 `rex.host` 声明的主机，以及客户端通过 `hosts.put` 添加的主机。声明的主机带有 `source`（例如 `init.lua:4`），通过 `hosts.put` 添加的主机则没有。

每台主机都按存储原样返回，包括本服务端不认识的字段。客户端通过 `hosts.put` 回传主机时必须保留这些字段。

声明有误或与其他主机标签重复的声明主机不会被列入 `hosts`，`diagnostics` 中的警告会指明声明它的行号。

在没有状态目录的情况下启动的服务端无法存储主机，因此仅列出声明的主机。

如果手动编辑破坏了存储主机的文件，调用会失败并返回 `conflict`，错误消息会指明该文件。

### `hosts.put`

向服务端的主机列表添加主机，或替换具有相同 ID 的主机。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `host` | 是 | 要添加的主机，或用于替换具有相同 `id` 的主机的记录。 |

添加主机的设备自行选择其 `id`，因此重复发送相同请求是安全的，不会产生重复项。如果 `host` 没有 `id`，服务端会生成一个。

如果 `host` 除了 `updated_at` 外的所有字段都与已存储的主机一致，则不做任何修改，结果中返回已存储的主机。

`label` 不能为空，不能以空白字符开头或结尾，且最多 64 个字符。列表中不能有另一台主机使用相同的标签（忽略大小写）。如果存在冲突，调用会失败并返回 `conflict`，错误消息会指明冲突主机（如果是声明主机，还会指明声明行号）。

`endpoints` 至少需要一个端点，每个端点都采用 `rex` 的 `-S` 选项可接受的格式。不允许使用 Unix 套接字和命名管道，因为它们的路径仅在所在机器上有效。

要修改声明主机，请 put 一个带有其 `id` 的主机记录。服务端从不写入配置文件；它会存储你发送的主机，并由其取代声明主机。put 操作也会恢复此前被 `hosts.remove` 移除的主机。

服务端会设置 `updated_at` 并丢弃 `source`。其他所有字段都会按发送原样存储，包括它不认识的字段。

当 put 操作改变了列表时，所有已连接的客户端都会收到 `hosts_changed` 事件。

如果 `host` 未通过校验，调用会失败并返回 `bad_request`，错误消息会指明出错字段。未指定状态目录启动的服务端无法存储主机，会失败并返回 `not_supported`。手动编辑破坏存储文件会导致调用失败并返回 `conflict`。

存储主机的文件最大为 1 MiB，足以容纳数千台主机。会使文件超出限制的 put 操作会失败并返回 `too_large`。

### `hosts.remove`

从服务端的主机列表中移除主机。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `id` | 是 | 要移除的主机。 |

移除不在列表中的主机不会报错。`removed` 为 false，不做任何修改，也不会发送事件，因此重复调用是安全的。省略 `id` 时行为相同。

服务端从不写入配置文件，因此移除声明主机会将其隐藏。移除取代了声明主机的已存储主机时，两者都会被移除。无论哪种情况，只有之后用相同 `id` 调用 `hosts.put` 才能恢复该主机。

当主机被移除时，所有已连接的客户端都会收到 `hosts_changed` 事件。

如果 `id` 不是有效的主机 ID，调用会失败并返回 `bad_request`。未指定状态目录启动的服务端无法存储主机，会失败并返回 `not_supported`。手动编辑破坏存储文件会导致调用失败并返回 `conflict`。

## server

### `server.apple.grant_file_access`

允许服务端及其运行的所有程序读取 Mac 应用获得的授权文件。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `files` | 是 | 要赋予读取权限的文件，按拖放或粘贴的顺序排列。最多 256 个。 |

当文件被拖放到终端或粘贴进终端时，Mac 应用会调用此方法。macOS 允许该应用打开文件，但未必允许服务端打开，因为 macOS 将两者视为不同的应用。

对于每个文件，服务端会先尝试直接打开 `path`，只有在失败时才使用 `token`。因此大多数文件（例如项目目录中的文件）会返回 `readable`，其令牌不会被使用。

服务端无法打开的文件不会导致调用失败。相对路径总是返回 `denied`。

访问权限持续到服务端退出。如果某个文件返回 `denied` 或客户端不认识的 `access` 值，请改为将该文件复制到服务端可读的位置。

指定超过 256 个文件的请求会失败并返回 `bad_request`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.apple.privacy_status`

报告服务端及其程序拥有的 macOS 隐私权限。

macOS 根据它认为对进程负责的应用来决定隐私权限。服务端运行的每个 shell 和程序都归属于服务端，因此它们获得的是此处列出的权限，无论展示其终端的应用被授予了什么权限。

只有服务端能读取自身的权限。Mac 应用会调用此方法来展示这些权限，并在用户在“系统设置”中更改权限后重新调用。

读取权限不会触发 macOS 向用户弹出任何询问。

`responsible_path` 是 macOS 认定对服务端负责的可执行文件。权限属于包含该文件的应用。当服务端是在终端应用中以前台方式启动时，该应用就是该终端应用。

请跳过你不认识的 `service`，并将你不认识的 `status` 视为 `unknown`。未在 macOS 上运行的服务端不会列出任何服务。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.config_reload`

重新加载配置文件，并通知所有客户端重新获取键位映射。

服务端会读取启动时使用的同一份配置文件（通常是 `init.lua`），以及该文件通过 `require` 加载的模块。

下一次 `client.keymap` 结果会在 `config.generation` 中报告相同的 `generation`，除非配置文件在此之前再次被重新加载。

阻止文件加载的错误（例如 Lua 语法错误）不会导致调用失败。服务端会保留上一次成功加载的绑定、操作和主机，并通过 `diagnostics` 报告错误。

如果配置文件已不存在，重新加载会移除它原先声明的绑定、操作和主机。这不算错误。

`diagnostics` 仅列出文件本身的问题。依赖客户端的问题（例如绑定到某个客户端不存在的操作）会改由 `client.keymap` 报告。

加载完成后，所有已连接的客户端都会收到包含新 `generation` 和 `hash` 的 `keymap_changed` 事件。如果加载启动、重启或停止了任何插件，该事件可能需要几秒钟才会到达。如果客户端最近一次 `client.keymap` 结果具有相同的 `hash` 且来自同一服务端进程（即相同的 `instance_id`），则可以保留其键位映射。

如果重新加载改变了主机列表（例如新增或移除了 `rex.host` 声明），所有已连接的客户端还会收到 `hosts_changed` 事件。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.diagnostics`

<div class="api-tags"><span class="api-tag channel">Snapshot</span></div>

报告服务端使用的资源（如内存）以及会话、区块和客户端的数量。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `include` |  | 要额外收集的分节：`terminals`、`malloc`、`sessions`、`clients`、`goroutines`、`runtime_metrics`。未知名称会被忽略。 |
| `top` |  | 每个列表返回的最大条目数。`0` 表示 `20`，大于 `100` 的值按 `100` 计算。 |
| `collect` |  | 在测量前执行垃圾回收并释放空闲内存。 |

只有通过服务端的 Unix 套接字或命名管道连接、且以与服务端相同的用户身份运行的调用方才可以调用此方法。其他所有调用方都会收到状态码为 403 的错误。

不带参数时，在任何规模的服务端上，返回结果都很小且收集开销很低。`include` 列出的每个分节都会消耗更多工作量。为了收集 `terminals`，服务端会逐个短暂暂停每个终端的输出，但不会唤醒已挂起的终端。

除非某个成员的说明指出其在为 0 时会被省略，否则缺失的成员表示未知。如果服务端不认识或无法提供你请求的某个分节，该分节也会缺失。

如需查看服务端使用的内存量，请读取 `process.memory_bytes`。不同平台的测量方式不同，因此仅在两个值的 `memory_kind` 相同时才可进行比较。

如需比较两次测量结果，请为两次调用都将 `collect` 设为 `true`。这样服务端会先执行垃圾回收并释放空闲内存；否则数字中会包含尚未回收的垃圾。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.focus_history.reverse`

按调用方主体执行的焦点变更历史向后回退。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` |  | 仅回退到此会话中的区块。客户端必须已附加到该会话。 |
| `not_session_id` |  | 仅回退到此会话以外会话中的区块。 |
| `window_id` |  | 仅回退到此窗口中的区块。 |
| `not_window_id` |  | 仅回退到此窗口以外窗口中的区块。 |
| `cursor` |  | 上一次结果返回的游标，用于从上次停止的位置继续向后回退。省略则从当前焦点处开始。 |

### `server.pairing.admit`

允许设备在未配对的情况下，直接在运行区块的服务端上打开客户端的数据流。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `device_id` | 是 | 设备连接时将使用的公钥，例如 `nodekey:2de6…`。请为每个服务端生成新密钥。 |
| `session_id` |  | 与 `block_id` 搭配使用，指定在另一个服务端上运行的区块。该调用会转发给那个服务端。两者都省略则在本服务端上为请求的 `forwarded_for` 中的客户端放行该设备。 |
| `block_id` |  | 其所属服务端应放行该设备的区块。需与 `session_id` 一同设置。 |

`device_id` 是设备为此目的生成的密钥的公钥部分。请为每个需要请求的服务端生成新密钥。

`session_id` 和 `block_id` 指定在另一个服务端上运行的区块。本调用会转发给那个服务端，由它放行该设备并返回其配对 `address`。连接必须能够使用该会话，与任何会话方法相同。

请妥善保密 `address`，不要记录日志或保存。它包含另一个服务端不对陌生人公开的密钥（与配对链接一样），尽管它不含令牌且不能用于请求配对。

使用该密钥拨号连接 `address`，方式与连接已配对服务端相同。该访客只能在那里打开 `/api/data` 而不能执行其他操作。它可以出示 `data.connect` 为调用方客户端签发的、针对该服务端上区块的票据；发给其他客户端的票据会被拒绝。

如果该访客连续五分钟没有任何数据流连接，另一个服务端会将其移除。再次调用即可重新放行，重复调用总是安全的。

在重新连接导致客户端获得新的 `client_id` 后，请使用相同密钥再次调用。该访客在旧 ID 下打开的数据流会立即终止。

如果区块运行在接收调用的本服务端上，调用会失败并返回 `not_supported`。请在当前已有的连接上打开该区块的数据流。

仅在代表客户端转发调用时才省略 `session_id` 和 `block_id`。被调用的服务端随后会亲自为帧中 `forwarded_for` 指定的客户端放行该设备；如果没有 `forwarded_for`，调用会失败并返回 `bad_request`。这两个字段必须同时设置或同时省略。

如果另一个服务端的配对功能尚未运行，本调用会启动它，这可能需要最多 30 秒。如果无法上线，调用会在 30 秒后失败并返回 `timeout`，或提前以 `conflict` 失败。

如果该密钥已与另一个服务端配对，或已被其他调用方放行，调用会失败并返回 `conflict`。请生成新密钥。

如果缺少 `device_id` 或它不是有效的设备 ID，调用会失败并返回 `bad_request`。

如果另一个服务端不支持设备配对，调用会失败并返回 `not_supported`。如果其设备策略关闭了配对，会失败并返回 `blocked_by_device_policy`。

无论调用因何失败，请像之前一样在已有连接上打开数据流。

### `server.pairing.close`

停止接受新设备的配对请求。已配对的设备保持配对状态。

调用后，新设备无法再请求配对，上一个链接也会失效。正在等待确认的设备会收到窗口已关闭的通知。已配对的设备保持配对并维持连接。

如果当前没有打开的配对窗口，调用不会改变任何状态，因此重复调用是安全的。

如果没有已配对的设备，配对功能随后会关闭。返回结果中 `state` 可能仍显示为 `on`，`server.status` 很快会报告 `off`。

如果服务端不支持设备配对，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.pairing.confirm`

在请求配对的设备显示相同确认码后，确认与其配对。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `device_id` | 是 | 来自配对状态的待确认请求的 `device_id`。 |

从状态中的 `pairing.request` 获取 `device_id`。请务必在用户确认该设备显示了相同的 `code` 后再执行确认。任何看到配对链接的人都可以请求配对，而且设备名称由对方自行填写。

确认会完成设备配对并关闭配对窗口，因此返回结果中不包含 `open_until`。此后该设备即可访问服务端。

如果没有该 ID 的设备正在等待确认，调用会失败并返回 `not_found`。该设备可能已放弃，或者配对窗口已关闭。

如果缺少 `device_id` 或它不是有效的设备 ID，调用会失败并返回 `bad_request`。设备 ID 的格式为 `nodekey:` 后跟 64 个十六进制数字。

如果服务端无法保存已配对设备列表，调用会失败并返回 `conflict`，该设备会继续保持等待状态。

如果服务端不支持设备配对，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.pairing.open`

允许一台新设备向服务端请求配对，并获取要展示给它的配对链接。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `name` |  | 该链接对此服务端的称呼，例如 `Studio`。设备会以该名称保存此服务端。省略则使用机器的主机名。超过 64 字节会被截断。 |

将 `link` 展示为二维码或复制到新设备。它包含一个一次性令牌，请勿记录日志或保存。

每次调用都会返回新链接，之前的链接随即失效。正在等待确认的设备会被丢弃。

在 `pairing.open_until`（调用后五分钟）之前，设备可使用该链接请求配对。随后所有者需调用 `server.pairing.confirm` 确认该设备。确认一台设备后会关闭窗口，因此每个链接只配对一台设备。

`name` 是链接对该服务端的称呼，设备会按此名称保存服务端。省略时服务端会使用机器的主机名。服务端会移除控制字符，并截断超过 64 字节的名称。

如果配对功能尚未运行，本调用会启动它，并在链接就绪后返回。这最多可能需要 30 秒，请为调用留出相应超时时间。如果配对无法上线，调用会在 30 秒后失败并返回 `timeout`，或提前以 `conflict` 失败并说明原因。

后续变化不会发送事件通知。如需检测是否有设备请求配对，请重新调用 `server.status`（例如每秒一次），直到到达 `pairing.open_until`。

如果服务端不支持设备配对，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.pairing.reject`

拒绝请求配对的设备。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `device_id` | 是 | 来自配对状态的待拒绝请求的 `device_id`。 |

从状态中的 `pairing.request` 获取 `device_id`。该设备会被告知所有者已拒绝请求，且在当前窗口期内不能再使用同一密钥发起请求。

配对窗口会保持打开直到 `open_until`，因此其他设备（例如用户自己的设备）仍可发起请求。可使用 `server.pairing.close` 关闭窗口。

如果没有该 ID 的设备正在等待确认，调用会失败并返回 `not_found`。

如果缺少 `device_id` 或它不是有效的设备 ID，调用会失败并返回 `bad_request`。

如果服务端不支持设备配对，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.pairing.remove`

取消某台设备的配对，使其无法再访问服务端。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `device_id` | 是 | 来自配对状态的待取消配对设备的 `id`。 |

从 `pairing.devices` 中某个设备的 `id` 获取 `device_id`。

服务端会将该设备从列表中移除，然后关闭其打开的所有连接。除非重新配对，否则该设备无法再访问服务端。

如果列表中已无设备且没有打开的配对窗口，配对功能随后会关闭。返回结果中的 `state` 可能仍显示为 `on`，`server.status` 很快会报告 `off`。

如果没有该 ID 的设备已配对，调用会失败并返回 `not_found`。

即使配对功能已关闭或仍在启动中，此调用也能生效。此后即使配对上线，该设备也无法访问服务端。

如果服务端无法读取或保存已配对设备列表，调用会失败并返回 `conflict`。

如果缺少 `device_id` 或它不是有效的设备 ID，调用会失败并返回 `bad_request`。

如果服务端不支持设备配对，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.plugin_restart`

重启服务端的某个区块插件。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `name` | 是 | 插件名称，即 `server.status` 在 `plugins` 中列出的名称。 |

`name` 是插件名称，即 `server.status` 在 `plugins` 中列出的名称。

重启开始后调用即返回。该插件的区块会先被保存，重启期间仍保留在各自窗格中，待插件重新运行后恢复。随着插件状态变化，所有客户端都会收到 `plugins_changed` 事件。

在任何状态下都可执行此调用。崩溃、放弃重试或已退出的插件会清除崩溃计数并立即启动。如果存在等待中的新版本程序，则会启动新版本。

只有位于服务端所在机器上的调用方可以调用此方法，其他调用方会收到状态码 403。

错误：如果没有名为该值的插件返回 `plugin_not_found`，如果配置文件禁用了它返回 `plugin_disabled`，在服务端正在启动或停止期间返回 `plugins_not_running`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.status`

获取服务端的标识、会话数量、配置、Tailscale 以及配对状态。

只有当两个服务端看到相同的文件时，它们才会报告相同的 `host_id`（同一台机器上由同一用户运行的两个服务端通常如此）。如果两个值不同或任一缺失，请假定两个服务端不共享文件。该值没有其他含义。

`config.generation` 统计配置文件的加载次数。`config.hash` 覆盖上一次加载的产物以及服务端各区块类型的操作和默认按键。两者均与同一时刻取得的 `client.keymap` 结果中的 `config` 匹配。

缓存了键位映射的客户端可以将 `config.hash` 和 `instance_id` 与已保存的值比较。只要任一不同，请重新调用 `client.keymap`。

`tailscale` 的后续变化会以 `tailscale_status_changed` 事件发送，只有调用了 `session.attach_all` 或 `session.bootstrap` 的连接才会收到。

`pairing` 仅对通过服务端 Unix 套接字或命名管道连接的调用方显示，因为只有这些调用方可以管理配对。其他所有调用方（例如通过内置 Tailscale 或已配对设备连接的调用方）不会收到 `pairing`，与不支持配对的服务端相同。其变化不会发送事件通知，如需查看最新状态请重新调用 `server.status`。该字段从不包含配对链接。

### `server.stop`

关闭服务端；若传入 `if_idle`，则仅在没有任何内容使用它时才关闭。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `if_idle` |  | 仅在服务端没有会话且没有其他客户端连接时停止。正在使用中的服务端会以 `conflict` 拒绝并继续运行。 |

只有位于服务端自身机器上、通过其 Unix 套接字或命名管道连接的客户端才能调用此方法。

不传入 `if_idle` 时，无论服务端正在执行什么操作都会立即停止，其会话中运行的所有程序都会终止。

传入 `if_idle` 时，仅当服务端没有任何会话（包括正在创建或关闭的会话），且除了调用方外没有其他已连接的客户端时，服务端才会停止；否则会继续运行并失败返回 `conflict`，错误消息会说明什么正在占用服务端。

检查和停止在同一原子步骤中完成。在检查后紧接着连接的客户端会被拒绝。

服务端会在关机前先发送回复。读取回复后请关闭连接，服务端最多会等待一秒让连接关闭后再停止。

嵌套在其他程序中运行且没有独立进程的服务端会以 `not_supported` 失败。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.tailscale.disable`

关闭内置 Tailscale，并保留其登录状态供下次启用使用。

关闭内置 Tailscale 会断开所有通过 tailnet 进入的连接，会话会继续运行。

设备会保留其登录状态，因此下次调用 `server.tailscale.enable` 时无需重新登录即可重连。如需登出，请改为调用 `server.tailscale.logout`。

如果内置 Tailscale 已处于关闭状态，调用不会改变任何状态并返回当前状态，因此重复调用是安全的。

如果服务端不支持运行内置 Tailscale，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.tailscale.enable`

开启内置 Tailscale，以便你 tailnet 上的设备可以访问该服务端。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `hostname` |  | 若本次调用启动设备，则使用的设备名，例如 `studio`。省略时服务端使用其配置的名称，或 `rex`。 |
| `allow_tailnet_members` | 是 | 为 true 时允许你的 tailnet 访问规则允许的任何人访问；为 false 时仅允许登录该设备的 Tailscale 用户本人访问。每次调用都会生效，即使设备已处于开启状态。 |
| `auth_key` |  | 无需浏览器即可登录设备的 Tailscale 认证密钥。仅在本次调用启动设备时使用。绝不会记录日志或保存。 |
| `advertise_tags` |  | 设备登录时使用的 Tailscale 标签，例如 `tag:rex`。仅在本次调用启动设备时使用。需要同时将 `allow_tailnet_members` 设为 true。 |
| `control_url` |  | 若本次调用启动设备，用于登录的控制服务器，例如 `https://headscale.example.com`。省略时服务端使用其配置的控制服务器，或 Tailscale 官方服务器。 |
| `outbound` |  | 为 true 时允许服务端所在机器上的命令和应用通过该设备连接 tailnet 设备，从而使机器无需安装 Tailscale 应用。除非显式请求，否则默认关闭。每次调用都会生效，即使设备已处于开启状态。 |

内置 Tailscale 是嵌入在 Rex 内部的一份 Tailscale 副本。它使服务端作为独立设备加入你的 tailnet，因此机器本身无需安装 Tailscale。

如果内置 Tailscale 已经处于开启状态，本次调用只会应用 `allow_tailnet_members`（及 `outbound`），不会重启设备或断开连接，并会忽略 `hostname`、`auth_key` 和 `advertise_tags`。

设备首次启动时必须登录 Tailscale。提供有效的 `auth_key` 可免浏览器登录；否则 `state` 会变为 `needs_login`，登录链接会出现在 `auth_url` 和服务端日志中。

设备会保留其登录状态，因此后续调用无需再传 `auth_key`。服务端从不记录日志、保存或返回该密钥。

`advertise_tags` 会将设备作为带标签设备登录（没有所有者），因此必须将 `allow_tailnet_members` 设为 true。用于登录设备的认证密钥或 OAuth 客户端必须有权授予这些标签。

本调用在设备启动后即返回，此时它可能尚未完成连接。只有当 `https.state` 为 `available` 时，服务端才可通过 tailnet 访问。请在调用了 `session.attach_all` 或 `session.bootstrap` 的连接上通过 `tailscale_status_changed` 事件跟踪进度。

如果 HTTPS 监听器随后失败，内置 Tailscale 会关闭：`state` 变为 `disabled`，`error` 会说明原因。

如果本次调用需要启动设备，但标签不是有效的 Tailscale 标签，或者传入标签的同时将 `allow_tailnet_members` 设为 false，调用会失败并返回 `bad_request`。

服务端正在关机时，调用会失败并返回 `conflict`。

如果服务端不支持运行内置 Tailscale，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.tailscale.login`

向 Tailscale 请求该服务端 Tailscale 设备的登录链接。

本调用会启动登录流程并立即返回，不会等待链接生成。如果 `auth_url` 为空，链接随后会通过 `tailscale_status_changed` 事件到达，只有调用了 `session.attach_all` 或 `session.bootstrap` 的连接才会收到该事件。链接就绪后 `server.status` 也会显示它。

在登录流程已在进行期间重复调用是安全的，不会启动第二个登录流程。

如果内置 Tailscale 已关闭，调用会失败并返回 `conflict`。请先调用 `server.tailscale.enable` 将其开启。

如果请求失败，或 Tailscale 在 10 秒内未接受该请求，调用会失败。服务端会在后台继续重试。

如果服务端不支持运行内置 Tailscale，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.tailscale.logout`

将服务端从 Tailscale 登出并关闭内置 Tailscale。

登出后，内置 Tailscale 会关闭。下次调用 `server.tailscale.enable` 时必须重新登录。

如果内置 Tailscale 已处于关闭状态，调用不会改变任何状态，已保存的登录状态会继续保留。如需登出，请先将其开启。

如果登出失败，或 Tailscale 在 10 秒内未响应，调用会失败且内置 Tailscale 保持开启状态，以便你重试。

如果服务端不支持运行内置 Tailscale，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.tailscale.rename`

在不重新登录的情况下更改服务端的 Tailscale 设备名称。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `hostname` | 是 | 新的设备名称，例如 `studio`：1 到 63 个 ASCII 字母、数字和连字符，不能以连字符开头或结尾。 |

设备会保留其身份和登录状态。在服务端退出之前，后续不传 `hostname` 的 `server.tailscale.enable` 调用也会使用新名称。

返回结果中的 `dns_name` 可能仍显示旧名称。新名称会通过 `tailscale_status_changed` 事件到达，该事件仅发送给调用了 `session.attach_all` 或 `session.bootstrap` 的连接。

如果内置 Tailscale 已关闭，调用会失败并返回 `conflict`。此时如需指定名称，请改为在调用 `server.tailscale.enable` 时传入 `hostname`。

如果 `hostname` 不是有效的设备名称，调用会失败并返回 `bad_request`。

如果服务端不支持运行内置 Tailscale，调用会失败并返回 `not_supported`。

服务端仅通过本地 Unix 套接字或 Windows 上的命名管道接受此方法。通过任何其他连接（例如 TCP 或 Tailscale）调用都会以状态码 403 失败。

### `server.version`

获取服务端正在运行的 Rex 版本及其构建方式。

缺少 `api_revision` 或 `api_min_revision` 表示 0。早于这些字段出现的服务端会省略两者。

### `server.whoami`

获取服务端如何识别你的身份，以及服务端运行所用的账号。

`principal` 包含哪些字段取决于其 `kind`。`peer` 包含 `uid` 和 `gid`，通常还有 `pid`。`windows_peer` 包含 `sid`，通常还有 `pid`。`tailscale` 客户端包含 `user_id`、`login_name` 和 `node`，如果其设备带标签还有 `tags`。`anonymous` 客户端不包含以上任何字段。

服务端在连接打开时识别客户端身份。只要连接保持打开，`principal` 就不会改变。

`principal` 描述的是服务端放行该客户端时已经做出的判定。请用它来展示当前连接者是谁，而不是用它决定客户端能做什么。

## session

### `session.attach`

附加到一个会话：开始接收其事件并获取其当前视图。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要附加到的会话。 |

连接会在服务端读取 `view` 之前就开始接收该会话的所有事件（包括 `block_event`）。请先应用 `view`，再按顺序应用所有 `seq` 大于响应中 `seq` 的事件，包括那些在响应之前就已到达的事件。

大多数接受 `session_id` 的方法仅在已通过本方法、`session.bootstrap` 或 `session.attach_all` 附加到该会话的连接上有效。在未附加的连接上调用会失败并返回 `conflict`。

附加会使该连接的客户端成为该会话的客户端之一。服务端会发送 `client_connected` 事件，`session.list_clients` 也会列出该客户端。

`data.connect`、`session.own_block` 和 `session.disown_block` 需要这种附加方式，仅通过 `session.attach_all` 附加是不够的。

对同一会话重复调用是安全的，会返回相同的 `client_id` 和最新的 `view`。

如果 `session_id` 不对应任何会话，调用会失败并返回 `session_not_found`。

### `session.attach_all`

开始接收整个服务端的事件并获取会话列表。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `event_scope` | 是 | 要接收哪些事件。`'session'` 会发送除 `block_event` 外每个会话的所有事件，外加 `session_created`、`session_destroyed`、`session_moved` 和 `tailscale_status_changed`。`'all'` 还会发送 `block_event` 以及客户端事件（例如 `client_joined`）。 |

除非需要 `block_event` 或客户端事件，否则请使用 `session`。使用 `all` 时，客户端事件包括 `client_joined`、`client_left`、`client_changed`、`client_performed` 和 `client_script_events_dropped`。除了 `session` 或 `all` 外的任何值都会失败并返回 `bad_request`。

无论范围如何，该连接仍会接收其通过 `session.attach` 附加的任何会话的所有事件。

该连接不会加入任何会话。它可以对所有会话调用方法，但不会出现在 `session.list_clients` 中，也不能调用 `data.connect` 或拥有区块。如需同时加入会话，请调用 `session.attach`，或使用 `session.bootstrap` 在一次调用中完成两者。

再次调用会用新的 `event_scope` 替换原有范围。

会话列表是在事件开始发送之后拍摄的快照。请在其基础上应用所有 `seq` 大于响应消息中 `seq` 的事件。

事件按顺序到达，且 `seq` 没有缺口。如果连接积压了超过 8 MiB 的未处理事件，服务端会关闭连接而不是跳过事件。请打开新连接以获取新快照。

### `session.bootstrap`

在一次调用中完成新连接的初始化：接收事件、列出会话并附加。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `event_scope` | 是 | 要接收哪些事件。`'session'` 会发送除 `block_event` 外每个会话的所有事件，外加 `session_created`、`session_destroyed`、`session_moved` 和 `tailscale_status_changed`。`'all'` 还会发送 `block_event` 以及客户端事件（例如 `client_joined`）。 |
| `preferred_session_id` |  | 如果存在则附加到此会话，否则服务端会附加它能附加的第一个会话。当设置了 `attach_session_ids` 时会被忽略。 |
| `attach_session_ids` |  | 要按顺序附加的会话列表。未知和重复的 ID 会被跳过，空列表表示不附加任何会话。省略则让服务端自动选择一个。 |
| `data_tickets` |  | 需要签发数据票据的区块类型列表。响应中会为已附加会话内每个匹配的可见区块提供一张票据。最多 8 项。 |

请将它作为新连接上的第一个请求发送。先应用其结果，再按顺序应用所有 `seq` 大于响应中 `seq` 的事件，包括那些在响应之前就已到达的事件。

`event_scope` 的作用与 `session.attach_all` 相同，且该连接随后可以对任何会话调用方法。除了 `session` 或 `all` 外的任何值都会失败并返回 `bad_request`。

如果省略 `attach_session_ids`，服务端会附加一个会话并在 `selected_session` 中返回它；若服务端没有会话，则为 null。

如果设置了 `attach_session_ids`（即使设为空数组），服务端会在 `attached_sessions` 中返回它实际附加的会话，并将 `selected_session` 留为 null。

如果在调用期间 `attach_session_ids` 中的某个会话被销毁，它会被从 `attached_sessions` 中省略。如果选为 `selected_session` 的会话在调用期间被销毁，调用会失败并返回 `session_not_found`。任何其他附加失败也会导致整个调用失败。

如果连接积压了超过 8 MiB 的未处理事件，服务端会关闭连接而不是跳过事件。请打开新连接并重新调用 `session.bootstrap`。

如果调用失败，请在重试前关闭连接并打开新连接，因为部分设置可能已经生效。

### `session.cancel_prompt`

<div class="api-tags"><span class="api-tag channel">Snapshot</span></div>

仅限区块调用：关闭调用方区块当前打开的提示。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |

只有区块可以通过其自身会话调用此方法。来自客户端的调用会失败并返回 `bad_request`。区块可以省略 `session_id`。

客户端会收到 `client_prompt_ended` 事件，且该区块的 `session.prompt` 调用会返回原因 `cancelled`。

此调用会在提示结束后返回。如果该区块当前没有打开的提示，此调用不会做任何操作。

### `session.close_layer`

关闭一个浮动层及其中的所有区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `layer_id` | 是 | 要关闭的浮动层。其中的所有区块也会一并关闭。 |

`layer_id` 必须指定一个浮动层。如果指定窗口自身的布局（即 `session.view` 中 `kind` 为 `tiled` 的图层），调用会失败并返回 `bad_request`。如需关闭窗口，请改用 `session.close_window`。

服务端会关闭该图层中的所有区块，从而终止其中运行的程序。调用在区块全部关闭后返回。

如果该图层原本持有焦点，焦点会返回此前持有焦点的图层，并落在那里最后聚焦的区块上；否则焦点不变。

如果该图层包含窗口中仅剩的区块，服务端会一并关闭该窗口。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `layer_id` 不对应该会话中的任何图层，会失败并返回 `not_found`。

### `session.close_window`

关闭一个窗口及其中的所有区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `window_id` |  | 要关闭的窗口。省略则关闭活动窗口。其中的所有区块也会一并关闭。 |
| `undoable_for_secs` |  | 保留该窗口内区块的秒数，以便调用方客户端使用 `client.undo_close` 恢复该窗口。当用户手动关闭窗口时传入此值。设为 0 或省略时会立即关闭。无论请求多少秒，服务端最多保留 600 秒。仅对附加到该会话的客户端生效。 |

服务端会关闭该窗口中的所有区块，从而终止其中运行的程序。调用在区块全部关闭后返回。

如果 `undoable_for_secs` 大于零，且调用方是附加到该会话的客户端，服务端会将该窗口的区块移出所有窗口并保持其继续运行，最多保留指定的秒数（上限 600 秒），以便 `client.undo_close` 将该窗口放回。每个区块仅在被真正释放时才会收到 `block_closed` 事件。

如果关闭的是活动窗口，它后面的窗口会成为活动窗口；如果它是最后一个窗口，则前一个窗口成为活动窗口。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `window_id` 指定的窗口不在该会话中，会失败并返回 `not_found`。关闭一旦开始，窗口就会离开会话，因此对同一窗口重复关闭也会失败并返回 `not_found`。

如果省略 `window_id` 且会话没有任何窗口，调用会失败并返回 `conflict`。

### `session.create`

创建一个会话，可选择同时在其中创建初始窗口。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `label` |  | 会话的标签，最多 128 个字符。省略则让服务端自动生成一个，例如 `quiet-meadow`。 |
| `initial_windows` |  | 随会话一起创建的窗口列表，按顺序排列。最后一个窗口将成为活动窗口。如果其中任意一个创建失败，服务端不会创建会话。 |
| `idempotency_key` |  | 由调用方选择的最多 128 字节的幂等键，使调用可以安全重试。若同一主体在短时间内以相同键重复调用同一方法，且先前调用已成功，则不会创建任何内容，而是直接返回先前的响应。 |

所有参数都是可选的。不传任何参数时，服务端会创建一个没有窗口的会话。

如果省略 `label` 或其为空，服务端会选择一个其他会话未使用的标签，例如 `quiet-meadow`。

服务端仅在 `initial_windows` 中的所有窗口都就绪后才会发送 `session_created`，因此不会有客户端看到只构建了一半的会话。如果任意窗口创建失败，服务端会关闭会话及其区块，本次调用失败。

初始窗口中的区块起初没有所有者，因为调用方客户端还不可能附加到一个尚未存在的会话上。如需拥有它们，请先调用 `session.attach`，再调用 `session.own_block`。

本调用不会将连接附加到新会话。如需接收其事件，请调用 `session.attach`。

如果布局格式错误，调用会在创建任何区块之前失败并返回 `bad_request`。如果某个变体没有任何创建器提供，会失败并返回 `not_found`。

如果服务端的会话数量已达上限，调用会失败并返回 `conflict`。

### `session.describe_block`

获取区块的详细信息，以及它提供的方法、事件和操作。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_id` | 是 | 要描述的区块。可以是已分离的区块。 |

`api` 会列出该区块提供的方法和事件，格式与 `block_creator.list` 相同。请以 `<creator>.<method>` 形式调用方法，传入 `session_id`、`block_id`，并将参数放在 `args` 下。

如果 `block_id` 指定的区块不在该会话中或正在关闭，调用会失败并返回 `not_found`。

### `session.destroy`

销毁一个会话并关闭其中的所有区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要销毁的会话。其中的所有区块都会关闭。 |
| `undoable_for_secs` |  | 隐藏保留该会话的秒数，以便调用方客户端使用 `client.undo_close` 将其恢复。当用户手动销毁会话时传入此值。设为 0 或省略时会立即关闭。无论请求多少秒，服务端最多保留 600 秒。仅对附加到该会话的客户端且该会话至少有一个窗口时生效。 |

服务端会关闭该会话中的所有窗口和区块。关闭终端会向其中运行的程序发送挂起信号（hang up），与关闭终端窗口相同。

调用在会话关闭后返回。`session_destroyed` 是关于该会话的最后一个事件，不过之后仍可能跟随一个针对它的 `client_script_events_dropped` 事件。

如果 `undoable_for_secs` 大于零、调用方通过 `session.attach` 或 `session.bootstrap` 附加到了该会话且该会话包含窗口，服务端会将该会话隐藏保留最多指定秒数（上限 600 秒）并保持其区块继续运行，以便 `client.undo_close` 将其恢复。对所有客户端而言它仍表现得如同已被销毁：所有客户端都会被分离，`session_destroyed` 会发出，指定该会话的请求会失败并返回 `session_not_found`。

为撤销而保留的会话既不会在销毁时，也不会在之后被服务端彻底关闭时发送 `block_closed` 事件。`session_destroyed` 始终是关于会话的最后一个事件，因此跟踪区块的客户端应将其视为该会话中所有区块的关闭。

如果 `client.undo_close` 恢复了该会话，服务端会为其发送 `session_created`，但不会发送 `block_created` 事件。请调用 `session.list_blocks` 或 `session.attach` 以获取其区块。

连接必须已通过 `session.attach`、`session.bootstrap` 或 `session.attach_all` 附加到该会话，否则调用会失败并返回 `conflict`。

如果 `session_id` 不对应任何会话，调用会失败并返回 `session_not_found`。

### `session.detach`

将连接从会话分离。连接保持打开，会话继续运行。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要分离的会话。 |

该连接的其他附加关系，以及通过 `session.attach_all` 接收的所有事件均不受影响。

客户端会离开该会话。服务端会发送 `client_disconnected` 事件，该客户端拥有的每个区块会转交给排队中的下一位客户端（如有）。

如果连接未附加到该会话，调用会成功且不做任何修改，即使该会话不存在也是如此。

对同一会话仍在进行中的 `session.attach` 不会被取消。本调用会直接成功且不执行分离，附加操作会继续完成。

如果连接之后再次附加到该会话，其客户端会保留相同的 `client_id`。

### `session.detach_block`

在不关闭区块的情况下将其移出所在窗口。区块会继续运行。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_id` | 是 | 要分离的区块。它会离开所在窗口，但继续运行。 |

`session.list_blocks` 会以 `placement` 为 `detached` 列出该区块，可用 `session.move_block` 将其重新放入窗口。

分离已经处于分离状态的区块会成功且不做任何修改。

如果该区块是所在窗口的最后一个区块，窗口也会一并关闭。如果它是浮动层中唯一的区块，该浮动层也会关闭。

如果该区块持有焦点，焦点会转移到其所在窗口中的另一个区块。

如需改为关闭区块，请调用 `block.close`。

如果 `block_id` 指定的区块不在该会话中，调用会失败并返回 `not_found`。

### `session.disown_block`

放弃调用方客户端对区块的所有权声明。结果会列出每个区块当前的所有者。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_ids` |  | 要放弃的区块列表。省略或留空表示放弃会话中的所有区块。 |

调用方客户端必须已通过 `session.attach` 或 `session.bootstrap` 附加到该会话。仅调用过 `session.attach_all` 的连接会失败并返回 `bad_request`。

调用方拥有的区块会转交给排队中的下一个已连接客户端，或者变为没有所有者。对于调用方未拥有的区块，调用方只会退出排队。

`blocks` 会按 `block_ids` 的顺序列出调用后每个区块的所有者（重复 ID 只列一次）。放弃所有区块时，按 `block_id` 排序。

每次所有者变更都会发送 `block_owner_changed`。如果窗口中的区块变更了所有者，调用还会发送一次 `session_view_changed`。

如果 `block_ids` 中有任何 ID 不是该会话中的区块，调用会失败并返回 `bad_request`，不会做任何修改。

### `session.float_block`

将一个区块从窗口布局移入一个新的浮动层。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_id` | 是 | 要浮动的区块。它必须位于窗口的布局中，不能已在浮动层中。 |
| `bounds` | 是 | 新浮动层的位置和大小，表示为窗口宽高的比例 `[x, y, w, h]`。必须位于窗口范围内。 |

`bounds` 从窗口左上角开始计算，其宽度和高度必须大于 0。

新图层位于该区块所在窗口内，并处于该窗口所有其他浮动层的最前方。

焦点和活动窗口不会改变。如果该区块是窗口布局中的已放大区块，由于它已离开布局，该放大状态会结束；其他放大状态保持不变。

将窗口布局中的最后一个区块浮动后，布局会变为空。窗口仍保持打开，`session.view` 中 `kind` 为 `tiled` 的图层会保留相同的 `layer_id`。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `block_id` 指定的区块不在任何窗口中（包括已分离区块），会失败并返回 `not_found`；无效的 `bounds` 会失败并返回 `bad_request`。

如果该区块已经在浮动层中，调用会失败并返回 `bad_request`。

### `session.focus_block`

聚焦一个区块，并在其所在窗口不是活动窗口时将其设为活动窗口。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_id` | 是 | 要聚焦的区块。它必须位于某个窗口中，该窗口会成为活动窗口。 |

该区块可以位于窗口的布局中，也可以位于浮动层中。

当焦点移至其他任意区块时，浮动层中的已放大区块会失去放大状态。窗口布局中的已放大区块仅在焦点移至该布局内的另一个区块时才会失去放大状态，而在浮动层获得焦点时会继续在后方保持放大。

如果该区块已在活动窗口中持有焦点，调用不会做任何修改。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `block_id` 指定的区块不在任何窗口中（包括已分离区块），会失败并返回 `not_found`。

### `session.focus_direction`

将焦点移动到左侧、右侧、上方或下方最近的区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `direction` | 是 | 从活动窗口的当前聚焦区块开始移动焦点的方向。 |
| `wrap` |  | 当该方向上没有区块时，是否从对侧边缘环绕继续。默认为 false。旧版服务端会忽略该字段并始终环绕。 |

搜索从活动窗口的聚焦区块开始，根据每个区块在屏幕上的位置覆盖该窗口中的所有区块（包括浮动层）。

焦点会移动到在该侧与当前聚焦区块相邻的最近区块。仅在角上相接的区块不算相邻。存在浮动层时，某个区块可能位于该方向上但并不相邻；仅当该侧没有相邻区块时，焦点才会移至此类区块。

当该侧有多个相邻区块时（例如一个宽区块上方并排有两个区块），调用方最近聚焦过的那个区块胜出。向下移动再向上移回会回到调用方最初的区块，即使期间有其他用户移动过焦点。服务端为每个用户单独维护这份历史。如果调用方从未聚焦过这些区块中的任何一个，则距离当前聚焦区块左上角最近的那个胜出。若仍然平手，则位于更前方的区块胜出。

如果 `direction` 方向上没有区块，焦点不会改变，调用仍会成功。移动焦点会按 `session.focus_block` 所述结束放大状态。

如果会话不存在，调用会失败并返回 `session_not_found`。如果会话没有任何窗口，会失败并返回 `conflict`。

### `session.focus_next_pane`

将焦点移动到活动窗口中的下一个区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `wrap` |  | 是否从最后一个区块跳回第一个区块。默认为 false。 |

区块按布局顺序排列：首先是窗口自身的布局（每个分栏的 `before` 侧排在 `after` 侧之前），然后是各个浮动层（从后到前）。

如果没有下一个区块，焦点不会改变，调用仍会成功。移动焦点会按 `session.focus_block` 所述结束放大状态。

如果会话不存在，调用会失败并返回 `session_not_found`。如果会话没有任何窗口，会失败并返回 `conflict`。

### `session.focus_next_window`

将下一个窗口设为活动窗口。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `wrap` |  | 是否从最后一个窗口跳回第一个窗口。默认为 false。 |

窗口顺序即 `session.view` 中 `windows` 的顺序。

每个窗口都会保留各自的聚焦区块，切换后该区块会接收键盘输入。

如果没有下一个窗口，什么都不会改变，调用仍会成功。

如果会话不存在，调用会失败并返回 `session_not_found`。如果会话没有任何窗口，会失败并返回 `conflict`。

### `session.focus_previous_pane`

将焦点移动到活动窗口中的上一个区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `wrap` |  | 是否从第一个区块跳回最后一个区块。默认为 false。 |

区块按布局顺序排列：首先是窗口自身的布局（每个分栏的 `before` 侧排在 `after` 侧之前），然后是各个浮动层（从后到前）。

如果没有上一个区块，焦点不会改变，调用仍会成功。移动焦点会按 `session.focus_block` 所述结束放大状态。

如果会话不存在，调用会失败并返回 `session_not_found`。如果会话没有任何窗口，会失败并返回 `conflict`。

### `session.focus_previous_window`

将上一个窗口设为活动窗口。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `wrap` |  | 是否从第一个窗口跳回最后一个窗口。默认为 false。 |

窗口顺序即 `session.view` 中 `windows` 的顺序。

每个窗口都会保留各自的聚焦区块，切换后该区块会接收键盘输入。

如果没有上一个窗口，什么都不会改变，调用仍会成功。

如果会话不存在，调用会失败并返回 `session_not_found`。如果会话没有任何窗口，会失败并返回 `conflict`。

### `session.focus_window`

将一个窗口设为活动窗口。焦点会移至该窗口上次聚焦的区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `window_id` | 是 | 要设为活动窗口的窗口。焦点会移至其中此前聚焦的区块。 |

如果该窗口已经是活动窗口，调用不会做任何修改。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `window_id` 指定的窗口不在该会话中，会失败并返回 `not_found`。

### `session.help`

描述此会话接受的方法以及其区块提供的方法。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |

结果格式与 `help.all` 相同，并附加了一个 `http` 字段。它仅描述该会话自身响应的方法（例如 `session.view` 和 `session.new_split`），以及该会话可用的创建器的区块方法。

大多数客户端会改用 `help.all`，它描述服务端提供的所有方法。

### `session.list`

列出服务端上的所有会话。

在 `session.move` 改变顺序之前，会话按创建顺序列出。`session.attach_all` 和 `session.bootstrap` 以相同顺序列出它们。

### `session.list_blocks`

列出会话中的所有区块，包括已分离的区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |

请将你不认识的 `placement` 值视作 `detached` 处理。该区块确实存在，你可以调用它的方法，但不要假定它显示在哪里。

区块按 `block_id` 排序。

已放置的区块具有 `window_id`（其所在窗口）和 `layer_id`（容纳它的图层）。窗口自身布局中的窗格位于该窗口的平铺图层中。将 `layer_id` 传给 `session.set_layer_state` 可以隐藏或显示浮动窗格。已分离的区块没有这两个字段。旧版服务端会省略 `layer_id`。

如需查看每个区块在窗口中的位置以及哪个区块持有焦点，请调用 `session.view`。

### `session.list_clients`

列出附加到该会话的客户端。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |

仅列出通过 `session.attach` 或 `session.bootstrap` 附加的客户端。仅调用过 `session.attach_all` 的连接不会被列出。如需列出所有已连接的客户端，请调用 `client.list`。

### `session.lower_layer`

将浮动层移动到最后方，或移到另一个浮动层的正下方。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `layer_id` | 是 | 要后移的浮动层。 |
| `relative_layer_id` |  | 同一窗口中的另一个浮动层，将目标图层置于其正下方。省略则移到所有其他浮动层之后。 |

`layer_id` 必须指定一个浮动层。如果指定窗口自身的布局（即 `session.view` 中 `kind` 为 `tiled` 的图层），调用会失败并返回 `bad_request`。

浮动层绝不会移到窗口布局的后面。处于最后方时，它位于所有其他浮动层之后、窗口布局之前。

如果该图层已经在目标位置，调用不会做任何修改。焦点和图层边界绝不会改变。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `layer_id` 不对应该会话中的任何图层，会失败并返回 `not_found`；如果 `relative_layer_id` 与 `layer_id` 相同，会失败并返回 `bad_request`。

如果 `relative_layer_id` 指定了 `kind` 为 `tiled` 的图层或另一个窗口中的图层，调用会失败并返回 `bad_request`。如果它不对应该会话中的任何图层，会失败并返回 `not_found`。

### `session.move`

将某个会话移动到 `session.list` 返回顺序中的另一个位置。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要移动的会话。 |
| `before_session_id` |  | 将该会话置于此会话正前方。省略则移至末尾。 |

此顺序对所有客户端相同。每次改变顺序的移动都会发送带有相同 `session_id` 和 `before_session_id` 的 `session_moved` 事件。

将会话移动到它当前所在的位置会成功且不做任何修改。

连接必须已通过 `session.attach`、`session.bootstrap` 或 `session.attach_all` 附加到要移动的会话，否则调用会失败并返回 `conflict`。

如果 `before_session_id` 指向正在移动的会话本身，调用会失败并返回 `bad_request`。

如果任一 ID 不对应任何会话，调用会失败并返回 `session_not_found`，错误消息会指明是哪一个。

### `session.move_block`

移动一个区块（或放置一个已分离区块），使其位于另一个区块旁的新分栏中。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_id` | 是 | 要移动的区块。可以是已分离区块或位于任意窗口中的区块。 |
| `anchor_block_id` | 是 | 要放在其旁边的锚点区块。它必须已放置在某个窗口中。 |
| `direction` |  | 如何划分锚点空间：`'horizontal'` 表示左右并排，`'vertical'` 表示上下排列。默认为 `horizontal`。 |
| `side` |  | 被移动区块放置的位置：`'before'` 表示左侧或上方，`'after'` 表示右侧或下方。默认为 `after`。 |
| `ratio` |  | `before` 部分所占空间比例，大于 0 且小于 1。默认为 0.5。 |

目标区块和锚点区块可以位于不同的窗口或图层中。

如果目标区块在原窗口中持有焦点，焦点会随它移动，其新窗口会成为活动窗口。已分离区块不会抢占焦点。

放大状态跟随区块本身。移动其他区块不会结束它。将窗口布局中的已放大区块移至浮动层或另一个窗口会结束其放大状态。在浮动层中保持焦点的已放大区块仍保持放大。

如果移动导致某个浮动层变为空，服务端会移除该图层。如果导致整个窗口变为空，服务端会关闭该窗口。如果窗口仍有浮动层，即使窗口布局变为空也会保留，并维持相同的 `layer_id`。

除了返回结果中指明的两个分栏外，所有分栏都保留其原有 ID。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `block_id` 与 `anchor_block_id` 相同，或 `ratio` 超出范围，会失败并返回 `bad_request`。如果任一区块不在该会话中，或锚点区块不在任何窗口中，会失败并返回 `not_found`。

如果目标区块原本处于分离状态或位于另一窗口，且锚点所在窗口的区块数已达上限，调用会失败并返回 `conflict`。

### `session.move_window`

将窗口移动到会话窗口顺序中的另一个位置。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `window_id` | 是 | 要移动的窗口。 |
| `before_window_id` |  | 将该窗口置于此窗口正前方。省略则移至末尾。 |

窗口顺序即 `session.view` 中 `windows` 的顺序以及 Rex.app 中标签页的顺序。`session.focus_next_window` 和 `session.focus_previous_window` 也遵循该顺序。

活动窗口、焦点以及各窗口中的区块均不会改变。如果该窗口已在目标位置，调用不会做任何修改。

如果会话不存在，调用会失败并返回 `session_not_found`。如果任一窗口不在该会话中，会失败并返回 `not_found`；如果 `before_window_id` 与 `window_id` 相同，会失败并返回 `bad_request`。

### `session.new_block`

创建一个区块但不将其放入任何窗口。之后可用 `session.move_block` 将其放置。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `flavor` | 是 | 要创建的区块变体，例如 `com.superlogical.terminal.shell`。`block_creator.list` 会列出所有变体。 |
| `options` |  | 传给区块创建器的设置，结构符合 `block_creator.list` 中该变体的 `options_schema`。 |
| `label` |  | 区块的标签，最多 128 个字符。默认为该变体的短名称，例如 `shell`。 |
| `host` |  | 运行该区块的主机，填 `hosts.list` 中某条记录的 ID，例如 `host:<uuid>`。省略则在本服务端上运行。区块会出现在本会话中，但由该主机的服务端运行。 |
| `idempotency_key` |  | 由调用方选择的最多 128 字节的幂等键，使调用可以安全重试。若同一主体在短时间内以相同键重复调用同一方法，且先前调用已成功，则不会创建任何内容，而是直接返回先前的响应。 |

服务端会将 `options` 原样传给该变体的创建器。

区块创建后处于分离状态：它会运行、发送事件并响应方法调用，但不会在任何窗口中显示。可用 `session.move_block` 将其放置在某个窗口内区块的旁边。

如果调用方客户端已附加到该会话，它将成为该区块的所有者。否则在有已附加客户端通过 `session.own_block` 认领前，该区块没有所有者。

格式错误的 `flavor` 或 `label` 会失败并返回 `bad_request`。没有任何创建器提供的变体会失败并返回 `not_found`。

如果服务端的区块数量已达上限，调用会失败并返回 `conflict`。

### `session.new_layer`

在窗口最前方创建一个新的浮动层，并在其中创建区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `window_id` |  | 要添加浮动层的窗口。省略则使用活动窗口。 |
| `bounds` | 是 | 新浮动层的位置和大小，表示为窗口宽高的比例 `[x, y, w, h]`。必须位于窗口范围内。 |
| `layout` | 是 | 要在浮动层中创建的区块及其排列方式。每个节点包含 `block`（带 `flavor` 及可选的 `options` 和 `label`），或 `split`（带 `direction`、`before`、`after` 及可选的 `ratio`）。 |
| `focus` |  | 是否将该窗口设为活动窗口并聚焦第一个新区块。默认为 false。 |
| `idempotency_key` |  | 由调用方选择的最多 128 字节的幂等键，使调用可以安全重试。若同一主体在短时间内以相同键重复调用同一方法，且先前调用已成功，则不会创建任何内容，而是直接返回先前的响应。 |

`bounds` 从窗口左上角开始计算，其宽度和高度必须大于 0。

`layout` 中的 `block` 节点会从指定 `flavor`（例如 `com.superlogical.terminal.shell`）启动一个新区块。`split` 节点将其空间一分为二，并在 `before` 和 `after` 中各容纳一个子节点。

在 `split` 节点中，`direction` 为 `horizontal` 时将 `before` 放在 `after` 左侧，为 `vertical` 时放在上方。`ratio` 是 `before` 所占空间的比例，大于 0 且小于 1，默认为 0.5。

`layout` 总是启动新区块。如需将已在窗口布局中的区块移入浮动层，请使用 `session.float_block`。

新图层位于该窗口所有其他浮动层的最前方。

无论是否设置 `focus`，窗口布局中的已放大区块都会在新图层后方继续保持放大。其他浮动层中的已放大区块仅在 `focus` 从其身上移走焦点时才会失去放大状态。

整个布局要么全部创建成功，要么全部取消。如果某个区块启动失败，服务端会关闭此前已启动的区块，本次调用失败。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `window_id` 指定的窗口不在该会话中，或没有任何创建器提供某个 `flavor`，会失败并返回 `not_found`。无效的 `bounds` 或格式错误的 `layout`、`flavor` 会失败并返回 `bad_request`。

如果省略 `window_id` 且会话没有任何窗口，调用会失败并返回 `conflict`。

如果调用会超出每个窗口的区块数上限或服务端区块总数上限，会失败并返回 `conflict`。

### `session.new_split`

在现有区块或分栏旁创建新分栏并在其中创建区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `anchor_id` |  | 要拆分其空间的区块或分栏。传区块 ID 会拆分该单个区块；传分栏 ID 会将新区块放在该分栏及其下所有内容旁边。省略则拆分 `window_id`（或活动窗口）中的聚焦区块。不要与 `window_id` 同时传入。 |
| `window_id` |  | 要拆分其聚焦区块的窗口。仅在省略 `anchor_id` 时传入。 |
| `direction` | 是 | 如何划分锚点空间：`'horizontal'` 表示左右并排，`'vertical'` 表示上下排列。 |
| `side` | 是 | 新区块放置的位置：`'before'` 表示左侧或上方，`'after'` 表示右侧或下方。 |
| `ratio` |  | `before` 部分所占空间比例，大于 0 且小于 1。默认为 0.5。 |
| `layout` | 是 | 要在锚点旁创建的区块及其排列方式。每个节点包含 `block`（带 `flavor` 及可选的 `options` 和 `label`），或 `split`（带 `direction`、`before`、`after` 及可选的 `ratio`）。 |
| `focus` |  | 是否将锚点所在窗口设为活动窗口并聚焦第一个新区块。默认为 false。 |
| `idempotency_key` |  | 由调用方选择的最多 128 字节的幂等键，使调用可以安全重试。若同一主体在短时间内以相同键重复调用同一方法，且先前调用已成功，则不会创建任何内容，而是直接返回先前的响应。 |

服务端会在启动新区块之前就选定要拆分的区块，因此新区块启动期间的焦点变化不会改变拆分位置。

`layout` 中的 `block` 节点会从指定 `flavor`（例如 `com.superlogical.terminal.shell`）启动一个新区块。`split` 节点将其空间一分为二，并在 `before` 和 `after` 中各容纳一个子节点。

在 `split` 节点中，`direction` 为 `horizontal` 时将 `before` 放在 `after` 左侧，为 `vertical` 时放在上方。`ratio` 是 `before` 所占空间的比例，大于 0 且小于 1，默认为 0.5。

新建分栏本身不会结束放大状态。如果设置了 `focus`，焦点会移至新区块，从而按 `session.focus_block` 所述结束放大状态。未设置 `focus` 时，已放大区块会保持放大，新区块隐藏在其后方。

如果 `anchor_id` 是分栏 ID，新分栏会取代该分栏的位置：旧分栏及其下所有内容位于一侧，`layout` 位于另一侧。以图层的顶层分栏为锚点会使新区块横跨整个图层。仅有一个区块的图层没有分栏，请改为锚定其区块。

此前已存在的分栏会保留其 ID。

整个布局要么全部创建成功，要么全部取消。如果某个区块启动失败，服务端会关闭此前已启动的区块，本次调用失败。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `window_id` 指定的窗口不在该会话中，或没有任何创建器提供某个 `flavor`，会失败并返回 `not_found`。同时传入 `anchor_id` 和 `window_id`、无效的 `ratio` 或格式错误的 `layout`、`flavor` 会失败并返回 `bad_request`。

如果 `anchor_id` 指定的区块不在任何窗口中（包括已分离区块），或指定的分栏不在任何窗口中，调用会失败并返回 `not_found`。如果同时省略 `anchor_id` 和 `window_id` 且会话没有任何窗口，会失败并返回 `conflict`。

如果调用会超出每个窗口的区块数上限或服务端区块总数上限，会失败并返回 `conflict`。

### `session.new_window`

创建一个窗口及其布局中的区块。默认情况下它会成为活动窗口。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `window_label` |  | 窗口的标签，最多 128 个字符。省略时会根据窗口 ID 生成默认标签，例如 `Window 89abcdef`。 |
| `layout` |  | 要在窗口中创建的区块及其排列方式。必填。每个节点包含 `block`（带 `flavor` 及可选的 `options` 和 `label`），或 `split`（带 `direction`、`before`、`after` 及可选的 `ratio`）。 |
| `focus` |  | 是否将新窗口设为活动窗口。默认为 true。如果会话原本没有活动窗口，新窗口总会成为活动窗口。 |
| `idempotency_key` |  | 由调用方选择的最多 128 字节的幂等键，使调用可以安全重试。若同一主体在短时间内以相同键重复调用同一方法，且先前调用已成功，则不会创建任何内容，而是直接返回先前的响应。 |

`layout` 中的 `block` 节点会从指定 `flavor`（例如 `com.superlogical.terminal.shell`）启动一个新区块。`split` 节点将其空间一分为二，并在 `before` 和 `after` 中各容纳一个子节点。

在 `split` 节点中，`direction` 为 `horizontal` 时将 `before` 放在 `after` 左侧，为 `vertical` 时放在上方。`ratio` 是 `before` 所占空间的比例，大于 0 且小于 1，默认为 0.5。

`layout` 总是启动新区块。如需放置已经存在的已分离区块，请使用 `session.move_block`。

在新窗口中，`block_ids` 中的第一个区块持有焦点。

整个布局要么全部创建成功，要么全部取消。如果某个区块启动失败，服务端会关闭此前已启动的区块，本次调用失败。

如果会话不存在，调用会失败并返回 `session_not_found`。如果缺少 `layout`、其格式错误，或某个 `flavor` 格式错误，会失败并返回 `bad_request`；如果没有任何创建器提供某个 `flavor`，会失败并返回 `not_found`。

如果调用会超出每个会话的窗口数上限、每个窗口的区块数上限或服务端区块总数上限，会失败并返回 `conflict`。

### `session.open_items`

在现有区块旁的新区块中打开文件或目录。服务端会根据其类型选择区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `items` | 是 | 要展示的项目列表，按顺序排列，数量为 1 到 4096。一次只能展示一个项目的区块只会收到 `index` 处的那一项。 |
| `index` |  | `items` 中要最先展示的项目的索引（从 0 开始）。默认为 0。它的类型决定由哪个区块打开这些项目。 |
| `opener` |  | 被拆分窗格以腾出空间放置新区块的区块。它必须位于某个窗口中。默认为活动窗口的聚焦区块。发起调用的区块自身始终是 opener，因此应省略此字段。 |
| `with` |  | 用于打开这些项目的变体，例如 `com.example.table.grid`。仅会尝试该变体，即使它并未声明支持该类型。它必须在 `block_creator.list` 中列出 `open`。省略则由服务端自动选择。 |
| `direction` |  | 如何划分 opener 的窗格：`'horizontal'` 将新区块放在右侧，`'vertical'` 放在下方。省略则按像素测量并划分窗格较长的一侧。 |
| `idempotency_key` |  | 由调用方选择的最多 128 字节的幂等键，使调用可以安全重试。若同一主体在短时间内以相同键重复调用同一方法，且先前调用已成功，则不会创建任何内容，而是直接返回先前的响应。 |

服务端会根据 `index` 处项目的名称和内容判断其类型，然后按匹配度从高到低依次尝试 `block_creator.list` 中 `open` 匹配该类型的变体，直到某个区块接受这些项目。

如果 opener 的窗格按像素计算宽大于高，新区块会放在其右侧，否则放在下方。两个区块各占一半窗格，且新区块获得焦点。设置 `direction` 可指定方向。

服务端会关闭未接受这些项目的区块。在此之前，该区块会出现在 `session.list_blocks` 中，但绝不会出现在任何窗口中。客户端会收到它的 `block_created` 和 `block_closed` 事件。

本调用可能需要几秒钟，且同一连接上的后续请求不会等待它。在使用新区块前，请先等待响应返回。

如果客户端在新区块放入窗口前断开连接，服务端会关闭该区块。

区块可为自身所在会话调用此方法，此时需省略 `session_id`、`opener` 和 `host_id`。调用方区块始终是 opener，因此指定其他区块会导致 `bad_request`。

如果调用方客户端已附加到该会话，它将拥有新区块。如果是区块发起的调用，新区块最初归调用方区块的所有者所有。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `items` 为空或过长、`index` 越界，或 `index` 处的项目不是带有绝对路径的文件或目录，会失败并返回 `bad_request`。

如果 `index` 处的项目不存在、opener 不在任何窗口中，或没有任何创建器提供 `with` 指定的变体，会失败并返回 `not_found`。如果项目无法读取或会话没有任何窗口，会失败并返回 `conflict`。

如果没有任何方式能打开该项目的类型、`with` 指定的变体不支持打开任何内容，或项目位于另一台机器上，会失败并返回 `not_supported`。

如果没有任何区块接受这些项目，且至少有一个区块拒绝了它们，调用会失败并返回 `refused` 及首个拒绝消息。如果没有拒绝但某个区块失败或超时，调用会失败并返回 `conflict`。

### `session.own_block`

为调用方客户端认领区块。结果会列出每个区块的所有者。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_ids` |  | 要认领的区块列表。省略或留空表示认领会话中的所有区块。 |
| `mode` |  | 认领方式。`'take'` 使调用方客户端立即成为所有者；`'request'` 仅使其成为无主区块的所有者，并在其他区块的原所有者放弃或离开时按顺序接管。默认为 `take`。 |

当附加到同一会话的客户端对某个区块有不同的诉求（例如终端尺寸）时，该区块会听从其所有者。拥有区块并不赋予对其的其他额外权限。

调用方客户端必须已通过 `session.attach` 或 `session.bootstrap` 附加到该会话。仅调用过 `session.attach_all` 的连接会失败并返回 `bad_request`。

无论哪种模式都会将调用方加入该区块的排队队列。当所有者放弃、分离或丢失连接时，区块会转交给排队中最近认领的已连接客户端，且任何 `take` 优先于所有 `request`。

连接断开的原所有者在重新连接时会重新取回它的每个区块，除非该区块的所有者在此期间再次发生变更。

`blocks` 会按 `block_ids` 的顺序列出调用后每个区块的所有者（重复 ID 只列一次）。认领所有区块时，按 `block_id` 排序。

每次所有者变更都会发送 `block_owner_changed`。如果窗口中的区块变更了所有者，调用还会发送一次 `session_view_changed`，因为 `session.view` 会显示所有者。

`mode` 为 `take` 或 `request` 以外的值会失败并返回 `bad_request`。

如果 `block_ids` 中有任何 ID 不是该会话中的区块，调用会失败并返回 `bad_request`，不会做任何修改。

### `session.prompt`

<div class="api-tags"><span class="api-tag channel">Snapshot</span></div>

仅限区块调用：在某个客户端的应用中向用户提问，并等待回答。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `client_id` | 是 | 要询问的客户端。它必须是已附加到该会话且曾向此区块发送过事件或方法调用的应用。 |
| `action` |  | 发起提问的区块操作短名称，例如 `rename`。客户端会收到完整名称。如果提问并非来自某个操作，请省略。如果传入了该区块类型不存在的名称，会失败并返回 `bad_request`。 |
| `timeout_ms` |  | 等待回答的超时时间，单位为毫秒。默认为 `300000`（5 分钟）。超过 `3600000`（1 小时）的值会被下调为 1 小时。 |
| `prompt` | 是 | 要提出的提问。最多可列出 2000 个项目，序列化为 JSON 后最大为 512 KiB。 |

只有区块可以通过其自身会话调用此方法。来自客户端的调用会失败并返回 `bad_request`。区块可以省略 `session_id`。

只有 `client_id` 指定的客户端会收到提问。它会收到带有该区块 `session_id` 和 `block_id` 的 `client_prompt_requested` 事件。

输入文本时结果包含 `text`，选择项目时包含 `ids`，没有回答时则包含 `reason`。可能的原因有 `cancelled`、`timeout`、`no_client`、`unsupported`、`busy` 和 `failed`。当原因为 `failed` 时，`detail` 会说明出错的原因。

该客户端必须已连接并附加到会话，且曾向此区块发送过事件或方法调用，否则原因为 `no_client`。如果该客户端不是应用，或版本过旧不支持显示提示，则原因为 `unsupported`。

`busy` 表示该客户端当前已在显示另一个提示。服务端不会重试询问，但区块可以自行重试。

`action` 是该区块某个操作的短名称。客户端会收到与 `client.keymap` 列出的相同的完整名称。如果传入了该区块类型不存在的名称，调用会失败并返回 `bad_request`。

此调用会在用户回答时返回，这可能需要数分钟。`timeout_ms` 默认为 `300000`（即 5 分钟）。超过 1 小时的超时时间会被下调为 1 小时。

同一区块一次只能打开一个提示。第二次调用会失败并返回 `conflict`，且当前已打开的提示会保持打开状态。

如果区块关闭、其所在窗口移至其他会话，或该客户端与会话分离，提示会自动结束。

### `session.raise_layer`

将浮动层移动到最前方，或移到另一个浮动层的正上方。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `layer_id` | 是 | 要前移的浮动层。 |
| `relative_layer_id` |  | 同一窗口中的另一个浮动层，将目标图层置于其正上方。省略则移到所有其他浮动层之前。 |

`layer_id` 必须指定一个浮动层。如果指定窗口自身的布局（即 `session.view` 中 `kind` 为 `tiled` 的图层），调用会失败并返回 `bad_request`。

如果该图层已经在目标位置，调用不会做任何修改。焦点和图层边界绝不会改变。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `layer_id` 不对应该会话中的任何图层，会失败并返回 `not_found`；如果 `relative_layer_id` 与 `layer_id` 相同，会失败并返回 `bad_request`。

如果 `relative_layer_id` 指定了 `kind` 为 `tiled` 的图层或另一个窗口中的图层，调用会失败并返回 `bad_request`。如果它不对应该会话中的任何图层，会失败并返回 `not_found`。

### `session.resize_layer`

移动或调整浮动层的大小。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `layer_id` | 是 | 要移动或调整大小的浮动层。 |
| `bounds` | 是 | 该图层的新位置和大小，表示为窗口宽高的比例 `[x, y, w, h]`。必须位于窗口范围内。 |

`layer_id` 必须指定一个浮动层。如果指定窗口自身的布局（即 `session.view` 中 `kind` 为 `tiled` 的图层），调用会失败并返回 `bad_request`。

`bounds` 从窗口左上角开始计算，其宽度和高度必须大于 0。

焦点和浮动层的叠放顺序不会改变。设为图层当前已有的边界不会做任何修改。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `layer_id` 不对应该会话中的任何图层，会失败并返回 `not_found`；无效的 `bounds` 会失败并返回 `bad_request`。

### `session.resize_pane`

移动两个区块之间的边框以改变它们的大小。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `direction` | 是 | 两个区块之间的分栏类型：`'horizontal'` 表示左右边框，`'vertical'` 表示上下边框。 |
| `before_block_id` | 是 | 位于边框左侧（当 `direction` 为 `vertical` 时为上方）的区块。 |
| `after_block_id` | 是 | 位于边框右侧（当 `direction` 为 `vertical` 时为下方）的区块。 |
| `ratio` | 是 | `before` 部分所占分栏空间的比例，大于 0 且小于 1。 |

这两个区块用于定位边框。服务端会查找在 `direction` 方向上同时满足 `before_block_id` 位于其左/上侧、`after_block_id` 位于其右/下侧的最内层分栏。这两个区块不必直接相邻。

`ratio` 没有默认值。与 `session.new_split` 不同，0 不代表均分。

两个区块可以位于任意窗口中（无论是否为活动窗口）。焦点不会改变。

本调用总是会递增 `revision` 并发送 `session_view_changed`，即使边框原本就已经在你请求的位置。

如果会话不存在，调用会失败并返回 `session_not_found`。如果两个区块 ID 相同或 `ratio` 超出范围，会失败并返回 `bad_request`；如果任一区块不在任何窗口中，会失败并返回 `not_found`。

如果两个区块位于不同窗口或图层，或没有匹配的分栏，调用会失败并返回 `bad_request`。

### `session.set_block_label`

设置区块的标签。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_id` |  | 要重命名的区块。必填。 |
| `label` |  | 新标签，最多 128 个字符。为空或省略时会恢复由区块 ID 生成的默认标签。 |

`block_id` 是必填项，省略会导致失败并返回 `bad_request`。

服务端会去除 `label` 两端的空白字符。空的 `label` 会恢复由区块 ID 生成的默认标签（例如 `Block 89abcdef`），而不是新区块初始的变体名称。

超过 128 个字符或包含控制字符的标签会失败并返回 `bad_request`。

重命名窗口中的区块会发送 `session_view_changed`。已分离区块不属于视图的一部分，因此重命名它不会发送事件，也不会改变 `revision`。

如果 `block_id` 指定的区块不在该会话中，调用会失败并返回 `not_found`。

### `session.set_label`

设置会话的标签。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `label` |  | 新标签，最多 128 个字符。为空或省略时会恢复服务端创建该会话时选择的标签。 |

服务端会去除 `label` 两端的空白字符。空的 `label` 会恢复服务端在创建该会话时自动选择的标签（例如 `quiet-meadow`），即使该会话创建时显式指定过标签也是如此。

超过 128 个字符或包含控制字符的标签会失败并返回 `bad_request`。

新标签会先发送 `session_label_changed`，再发送 `session_view_changed`。设为会话当前已有的标签不会做任何修改。

### `session.set_layer_state`

最小化浮动层或将其恢复为正常状态，并可选择同时将其前置并聚焦。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `layer_id` | 是 | 要更改状态的图层。 |
| `state` | 是 | 要设置的状态：`'normal'` 或 `'minimized'`。 |
| `focus` |  | 是否在同一次变更中同时前移该图层、聚焦其中最后聚焦的区块并激活其所在窗口。要求 `state` 为 `'normal'` 且图层内包含区块。默认为 false。 |

只有浮动层可以最小化。最小化窗口自身的布局（即 `session.view` 中 `kind` 为 `tiled` 的图层）会失败并返回 `bad_request`；将其设为 `normal` 会成功且不做任何修改。

当 `focus` 设为 `true` 时，会在同一个 `revision` 中同时前移该图层、聚焦其中上次聚焦的区块（或首个区块）并激活其所在窗口。这也适用于已经处于 `normal` 状态的图层和平铺图层。`focus` 与 `minimized` 同传，或用于没有任何区块的图层时，会失败并返回 `bad_request`，不做任何修改。

`state` 必须是 `normal` 或 `minimized`，其他任何值都会失败并返回 `bad_request`。

已最小化的图层仍留在 `session.view` 中且 `state` 为 `minimized`，其区块继续运行，并保留其边界和在堆叠中的位置。正常状态的图层会省略 `state`。

最小化当前持有焦点的图层会将焦点移至此前使用的图层或最近的可见窗格，并结束该图层中的放大状态。窗口布局中的已放大区块会保持放大，除非焦点落到了该布局内的另一个区块上。将图层恢复为正常状态会保持当前焦点不变。设为图层当前已有的状态不会做任何修改。

窗口必须保留至少一个可见窗格，因此最小化持有其最后可见窗格的图层会失败并返回 `bad_request`。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `layer_id` 不对应该会话中的任何图层，会失败并返回 `not_found`。

### `session.set_window_label`

设置窗口的标签。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `window_id` | 是 | 要重命名的窗口。 |
| `label` |  | 新标签，最多 128 个字符。为空或省略时会恢复由窗口 ID 生成的默认标签。 |

服务端会去除 `label` 两端的空白字符。空的 `label` 会恢复由窗口 ID 生成的默认标签，例如 `Window 89abcdef`。

超过 128 个字符或包含控制字符的标签会失败并返回 `bad_request`。

新标签会先发送 `window_label_changed`，再发送 `session_view_changed`。设为窗口当前已有的标签不会做任何修改。

如果 `window_id` 指定的窗口不在该会话中，调用会失败并返回 `not_found`。

### `session.swap_blocks`

交换两个区块的位置。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_id` | 是 | 要交换的两个区块之一。 |
| `other_block_id` | 是 | 另一个区块。两者的顺序无关紧要。 |

两个区块都必须位于窗口中，它们可以位于不同的窗口或图层。

只会移动这两个区块。分栏及其大小和 ID、浮动层以及窗口顺序均保持不变。

如果其中一个区块在活动窗口中持有焦点，焦点会随它移到新位置，该位置所在的窗口会成为活动窗口。

放大状态跟随区块本身，不会转给另一个区块。如果已放大区块仍处于其放大状态允许的位置（布局放大仍在窗口布局中，或浮动层放大仍在浮动层中且持有焦点），它会保持放大；否则放大状态结束。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `block_id` 与 `other_block_id` 相同，会失败并返回 `bad_request`。如果任一区块不在任何窗口中（包括已分离区块），会失败并返回 `not_found`。

### `session.transfer_window`

在保持区块继续运行的情况下，将一个窗口移动到另一个会话。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 包含该窗口的源会话。 |
| `window_id` | 是 | 要移动的窗口。 |
| `to_session_id` | 是 | 要将窗口移入的目标会话。必须是不同的会话。 |
| `before_window_id` |  | 目标会话中要置于其正前方的窗口。省略则放到末尾。 |
| `focus` |  | 是否将该窗口设为目标会话的活动窗口。默认为 false。如果目标会话原本没有活动窗口，它总会成为活动窗口。 |

窗口会保留其 ID、标签、布局、聚焦区块和放大状态，其区块会保留各自的 ID 并继续运行。终端会保留其程序和回滚历史。

源会话会发送 `window_closed` 以及针对每个区块的 `block_closed`（`reason` 为 `request`），如同窗口被关闭了一样。目标会话会为每个区块发送 `block_created`，再发送 `window_created`。同时附加到两个会话的客户端会看到相同 ID 在一个会话中关闭并在另一个会话中打开。

通过源会话打开的区块数据流会终止，请通过目标会话重新打开。

如果调用方客户端已附加到目标会话，它将成为这些区块的所有者，并为每个区块发送 `reason` 为 `move` 的 `block_owner_changed` 事件；否则在有客户端认领前这些区块没有所有者。

已在终端中运行的程序会保留启动时的 `REX_SESSION` 值，该值仍指向窗口离开的源会话。

如果源会话没有其他窗口，它会变成没有窗口的状态，与调用 `session.close_window` 之后相同。

如需在同一会话内重新排序窗口，请使用 `session.move_window`。如果 `to_session_id` 与 `session_id` 相同，调用会失败并返回 `bad_request`。

如果目标会话的窗口数已达上限，或窗口中的某个区块仍在启动或正被其他调用移动，调用会失败并返回 `conflict`，窗口保持原位。

如果任一会话不存在，调用会失败并返回 `session_not_found`，错误消息会指明是哪一个。如果 `window_id` 不在源会话中，或 `before_window_id` 不在目标会话中，会失败并返回 `not_found`。

### `session.view`

在一次快照中获取会话的窗口、它们的布局以及其中的区块。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |

新会话的 `revision` 从 0 开始，每次视图变化时加 1。请仅在同一会话内比较修订号，并保留修订号最高的视图。

`session_view_changed` 事件仅携带新的修订号，而不包含视图本身。这些事件可能不按修订号顺序到达，因此仅当事件的修订号高于你当前持有视图的修订号时才调用 `session.view`。

`window_created`、`window_closed`、`window_label_changed`、`active_window_changed` 和 `session_label_changed` 会在同一变更对应的 `session_view_changed` 事件之前到达。

视图仅包含位于窗口中的区块。`session.list_blocks` 还会列出已分离的区块。

视图描述的是结构而非内容。如需读取区块显示的内容，请调用其自身的方法，例如 `com.superlogical.terminal.format`。

### `session.zoom_block`

将某个区块放大至填满整个窗口，或取消放大。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `session_id` | 是 | 要操作的会话。 |
| `block_id` |  | 要放大的区块。它会获得焦点，且其窗口会成为活动窗口。省略则使用 `window_id`（或活动窗口）的聚焦区块。 |
| `window_id` |  | 要放大其聚焦区块的窗口。活动窗口不会改变。仅在省略 `block_id` 时传入。 |
| `zoom` |  | 设为 true 以放大，设为 false 以恢复布局。省略则在两者间切换。 |

传入 `block_id` 时，服务端会先像 `session.focus_block` 一样聚焦该区块并激活其窗口。传入 `window_id` 时，焦点和活动窗口都不会改变。

每个窗口有两个独立的放大状态：一个用于窗口布局，一个用于浮动层，两者可以同时启用。本调用会更改目标区块所在图层的放大状态。`session.view` 会分别将它们报告为 `tiled_zoomed_block_id` 和 `zoomed_block_id`。

窗口布局中的已放大区块显示在浮动层之后。当浮动层持有焦点时它会保持放大，仅当焦点移至该布局中的另一个区块时才会结束放大。浮动层中的已放大区块显示在所有内容的最前方，当焦点移至其他任意区块时其放大状态就会结束。

放大仅改变显示效果，布局本身不变。对布局的变更（例如新建分栏）不会结束放大状态，除非它如上所述移动了焦点或将已放大区块移出了窗口布局。

如果会话不存在，调用会失败并返回 `session_not_found`。如果 `block_id` 指定的区块不在任何窗口中，或 `window_id` 指定的窗口不在该会话中，会失败并返回 `not_found`。同时传入两者会失败并返回 `bad_request`。

如果同时省略 `block_id` 和 `window_id` 且会话没有任何窗口，调用会失败并返回 `conflict`。

## target

### `target.complete`

列出以指定前缀开头的标签、窗口位置和短 ID。用于在用户输入名称时提供自动补全。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `kinds` | 是 | 要补全的类型：`session`、`window`、`block` 或 `client`，规则与 `target.resolve` 相同。补全结果按此顺序返回。 |
| `prefix` | 是 | 当前已输入的文本。它会匹配标签开头（忽略大小写）、窗口位置和短 ID。空前缀匹配所有内容。 |
| `context` |  | 调用方所在的位置。仅使用调用方所属的会话（按 `target.resolve` 的方式从 `block_id` 或 `session_id` 获取）。未指定 `scope.session` 时，窗口和区块均来自该会话。 |
| `scope` |  | 将补全限制在单个会话内，或将区块补全限制在单个窗口内，规则与 `target.resolve` 相同。 |

`kinds`、`scope` 和 `context` 决定搜索范围的方式与 `target.resolve` 相同，并在相同情况下失败返回 `bad_request`。仅从 `context` 中提取调用方的会话。

`prefix` 会忽略大小写匹配标签开头，补全结果保留标签原有大小写。`prefix` 两端的空白字符会被忽略；如果内部包含控制字符（例如制表符），调用会失败并返回 `bad_request`。

窗口还会按位置匹配，因此前缀 `1` 会匹配窗口 1、10、11 等。空前缀会匹配所有位置。

空前缀或仅由十六进制数字组成的前缀还会匹配短 ID 的开头。短 ID 是 ID 末尾的六位十六进制数字（例如 `12bef5`），`target.resolve` 支持将其作为 ID 结尾进行匹配。

同一个对象可能出现多次，例如某个窗口的标签和短 ID 都以该前缀开头。

补全结果按 `kinds` 的顺序分组。在每个分组内，标签排在最前（忽略大小写排序），其次按顺序排窗口位置，最后按排序后的顺序排短 ID。

如果 `scope.session` 或 `scope.window` 匹配不到任何内容或匹配到多个对象，`completions` 会为空，调用不会失败。

除非设置了 `scope.window`，否则已分离的区块也会包含在内。

要补全客户端，请将 `kinds` 设为 `["client"]`。客户端按标签和短 ID 补全，每个目标的 `where` 字段会标明程序名称，例如 `Rex.app 1.6.0`。

### `target.resolve`

按 ID、标签或位置查找会话、窗口、区块或客户端。每个查询都会获得各自的结果，指明它匹配了单个对象、未匹配到任何对象还是匹配了多个对象。

| 字段 | 必填 | 描述 |
| --- | --- | --- |
| `kinds` | 是 | 每个查询可以指代的类型：`session`、`window`、`block` 或 `client`。每种类型最多列一次，且 `client` 只能单独列出。 |
| `queries` | 是 | 要查找的名称列表。每项可以是完整 ID、标签、窗口位置、ID 结尾，或用于选择默认值的空字符串。当 `kinds` 包含 `session` 但不包含 `block` 时，区块的完整 ID 会指代包含它的会话。 |
| `context` |  | 调用方所在的位置，例如运行脚本的终端。其中已不存在的 ID 会被忽略。 |
| `scope` |  | 将搜索限制在单个会话内，或将区块搜索限制在单个窗口内。当 `kinds` 包含 `session` 时不允许使用。 |

`kinds` 中必须至少列出一种类型，每种只能列一次，且 `client` 只能单独列出，否则调用会失败并返回 `bad_request`。服务端不认识的类型也会以同样方式失败（当服务端版本低于客户端时可能发生）。

至少发送一个查询，否则调用会失败并返回 `bad_request`。每个查询在 `results` 中按相同顺序对应一项。未匹配到或匹配到多个对象的查询不会导致调用失败：其 `status` 为 `not_found` 或 `ambiguous`。

服务端按四个步骤依次尝试每个查询，并在首个产生匹配的步骤停止：完整 ID、标签（忽略大小写）、窗口位置、ID 结尾（4 到 32 位十六进制数字）。因此标签为 `2` 的窗口会优先于第 2 个窗口。如果胜出步骤匹配了多个对象，结果为 `ambiguous`。

形如完整 ID 开头的查询（例如 `block:`）仅作为完整 ID 尝试匹配。如果该 ID 格式错误、`kinds` 未包含该类型，或没有任何对象拥有该 ID，其结果为 `not_found`。

有一个例外：当 `kinds` 包含 `session` 但不包含 `block` 时，区块的完整 ID（例如 `$REX_BLOCK`）会指代容纳该区块的会话。此时会搜索所有会话，即使 `context` 指定了另一个会话。`scope.session` 也以同样方式接受区块 ID。如果没有已打开的区块拥有该 ID，结果为 `not_found`；正在关闭的区块不计入。只有完整区块 ID 适用此规则，区块标签或 ID 结尾不会指代会话。

只有窗口具有位置。`1` 是其会话中的第一个窗口，按 Rex.app 将其显示为标签页的顺序计算。当搜索多个会话时，同一个位置可能在每个会话中各匹配一个窗口。

当 `kinds` 列出多种类型时，同一个查询可能匹配不同种类的对象（例如标签相同的会话和窗口）。此时结果为 `ambiguous`，每个候选项的 `kind` 会说明它是什么。

未指定 `scope.session` 时，窗口和区块仅在调用方所属会话中搜索。该会话是容纳 `context.block_id` 的会话（如果该区块仍打开），否则是 `context.session_id` 指定的会话。区块优先是因为窗口移到另一个会话时区块会随之移动，而保存的会话 ID 仍指向旧会话。如果两者都不适用，则会搜索所有会话。此规则同样适用于完整 ID，因此查询另一个会话中区块的完整 ID 会返回 `not_found`。

如果 scope 未匹配到或匹配到多个对象，所有结果都会获得对应的 `not_found` 或 `ambiguous` 状态，且其 `reason` 会说明是哪个 scope 失败。对于有歧义的 scope，`candidates` 会列出它可能指代的对象。

空查询或仅含空格的查询表示请求默认值，例如脚本正在运行的区块。当 `kinds` 列出多种类型时，空查询会获取其中最具体类型的默认值：依次为 `block`、`window`、`session`。

空的 `session` 查询会选择调用方所属的会话，或当只有一个会话时选择该会话。没有会话时返回 `not_found`，有多个会话时返回 `ambiguous`。

空的 `window` 查询会选择容纳 `context.block_id` 的窗口。如果未设置该区块或它已分离，则选择所搜索会话的活动窗口。如果因 `scope.session` 和 `context` 均未指定而搜索了多个会话，则返回 `ambiguous`，并在 `candidates` 中列出可供选择的会话。

空的 `block` 查询会在 `context.block_id` 位于搜索范围内时选择它；否则选择空 `window` 查询将选择的窗口中的聚焦区块。指定了 `scope.window` 时，它会忽略 `context.block_id` 并选择该窗口的聚焦区块。

区块候选项包含 `layer_id`，即容纳该区块的图层。你可以将其传给 `session.set_layer_state`，无需读取 `session.view` 即可隐藏或显示按标签找到的浮动窗格。窗口自身布局中的窗格位于该窗口的平铺图层中。旧版服务端会省略 `layer_id`。

区块搜索包含已分离的区块（它们仍在运行但未放置在任何窗口中），它们没有 `window_id` 或 `layer_id`。`scope.window` 会排除它们。区块的 `where` 显示为 `window 2` 或 `detached`；当搜索多个会话时还会标明会话名，例如 `window 2 of work`，而窗口的 `where` 会显示为 `in work`。

要查找已连接的客户端（例如 Rex.app），请将 `kinds` 设为 `["client"]`。由于客户端没有位置，客户端查询会匹配完整 ID、标签或 ID 结尾。除非 `scope.session` 将搜索限制为附加到该会话的客户端，否则会搜索所有已连接的客户端。

空的 `client` 查询会在 `context.client_id` 位于搜索范围内时选择它；否则选择连接时唯一将其类型报告为 `app` 的客户端（例如 Rex.app）。没有此类应用时返回 `not_found`，有多个时返回 `ambiguous`。

`scope.window` 会在所搜索的会话中查找。如果 `kinds` 包含 `session` 却同时传入了 `scope`（即使是空对象），或者设置了 `scope.window` 而 `kinds` 并非仅有 `block`，调用会失败并返回 `bad_request`。包含控制字符（例如换行符）的查询或 scope 也会以同样方式失败。
