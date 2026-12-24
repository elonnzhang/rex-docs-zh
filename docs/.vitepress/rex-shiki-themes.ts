import type { ThemeRegistrationRaw } from 'shiki'

export const rexLightTheme: ThemeRegistrationRaw = {
  name: 'rex-light',
  type: 'light',
  colors: {
    'editor.background': '#ffffff',
    'editor.foreground': '#181d16',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: '#61685e' },
    },
    {
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.control',
        'keyword.operator.expression',
        'keyword.operator.new',
        'keyword.operator.word',
        'variable.language',
      ],
      settings: { foreground: '#e8033e' },
    },
    {
      scope: [
        'keyword.operator',
        'punctuation',
        'meta.brace',
        'punctuation.separator',
        'punctuation.terminator',
        'punctuation.definition.tag',
      ],
      settings: { foreground: '#a6667a' },
    },
    {
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'constant.numeric',
        'constant.language',
        'constant.character',
        'constant.other',
        'support.constant',
      ],
      settings: { foreground: '#af26ff' },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call',
        'entity.name.command',
        'support.function.builtin',
        'meta.statement',
      ],
      settings: { foreground: '#ca4c04' },
    },
    {
      scope: [
        'variable.other.property',
        'support.type.property-name',
        'entity.other.attribute-name',
        'variable.parameter',
        'entity.name.tag',
        'meta.property-name',
        'support.type',
        'entity.name.type',
        'entity.name.class',
        'entity.name.option',
      ],
      settings: { foreground: '#5a60fe' },
    },
    {
      scope: [
        'variable',
        'variable.other',
        'variable.other.readwrite',
        'support.variable',
        'meta.definition.variable',
      ],
      settings: { foreground: '#d801ad' },
    },
    {
      scope: ['meta.embedded', 'source'],
      settings: { foreground: '#181d16' },
    },
  ],
}

export const rexDarkTheme: ThemeRegistrationRaw = {
  name: 'rex-dark',
  type: 'dark',
  colors: {
    'editor.background': '#191c17',
    'editor.foreground': '#ececea',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: '#92998f' },
    },
    {
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.control',
        'keyword.operator.expression',
        'keyword.operator.new',
        'keyword.operator.word',
        'variable.language',
      ],
      settings: { foreground: '#ff6e81' },
    },
    {
      scope: [
        'keyword.operator',
        'punctuation',
        'meta.brace',
        'punctuation.separator',
        'punctuation.terminator',
        'punctuation.definition.tag',
      ],
      settings: { foreground: '#c0909c' },
    },
    {
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'constant.numeric',
        'constant.language',
        'constant.character',
        'constant.other',
        'support.constant',
      ],
      settings: { foreground: '#c989fe' },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call',
        'entity.name.command',
        'support.function.builtin',
        'meta.statement',
      ],
      settings: { foreground: '#ff8b5d' },
    },
    {
      scope: [
        'variable.other.property',
        'support.type.property-name',
        'entity.other.attribute-name',
        'variable.parameter',
        'entity.name.tag',
        'meta.property-name',
        'support.type',
        'entity.name.type',
        'entity.name.class',
        'entity.name.option',
      ],
      settings: { foreground: '#8f9fff' },
    },
    {
      scope: [
        'variable',
        'variable.other',
        'variable.other.readwrite',
        'support.variable',
        'meta.definition.variable',
      ],
      settings: { foreground: '#ff71d6' },
    },
    {
      scope: ['meta.embedded', 'source'],
      settings: { foreground: '#ececea' },
    },
  ],
}
