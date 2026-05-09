import { Word } from '../types/word';
const store: Map<string, Word> = new Map([
['1', { id: '1', term: 'Hola', translation: 'Hello', example: 'Hola, ¿cómo estás?', audioUrl: 'http://s.com/hola.mp3', language: 'Spanish', proficiency: 5 }],
['2', { id: '2', term: 'Gato', translation: 'Cat', example: 'El gato duerme.', audioUrl: 'http://s.com/gato.mp3', language: 'Spanish', proficiency: 2 }]
]);
export default store;