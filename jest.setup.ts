import { TextDecoder as NodeTextDecoder, TextEncoder as NodeTextEncoder } from 'util';

global.TextEncoder = NodeTextEncoder as typeof TextEncoder;
global.TextDecoder = NodeTextDecoder as typeof TextDecoder;
