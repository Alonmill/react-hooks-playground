


interface ScrambleWordsState {
    words: string[];  
    currentWord: string;
    scrambledWord: string;
    guess: string;
    points: number;
    errorCounter: number;
    maxAllowErrors: number;
    skipCounter: number;
    maxSkips: number;
    isGameOver: boolean;
    totalWords: number;
}

type ScrambleWordsAction = 
    | {type: "SET_GUESS", payload: string}
    | {type: "CHECK_ANSWER"}
    | {type: "SKIP_WORD"}
    | {type: "START_NEW_GAME", payload: ScrambleWordsState}


const GAME_WORDS = [
  'REACT',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'HTML',
  'ANGULAR',
  'SOLID',
  'NODE',
  'VUEJS',
  'SVELTE',
  'EXPRESS',
  'MONGODB',
  'POSTGRES',
  'DOCKER',
  'KUBERNETES',
  'WEBPACK',
  'VITE',
  'TAILWIND',
];

// Esta función mezcla el arreglo para que siempre sea aleatorio
const shuffleArray = (array: string[]) => {
  return array.sort(() => Math.random() - 0.5);
};

// Esta función mezcla las letras de la palabra
const scrambleWord = (word: string = '') => {
  return word
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
};

export const getScrambleInitial = ():ScrambleWordsState => {   
    const shuffleArrayInit = shuffleArray([...GAME_WORDS]);
    const scrambleWordInit = scrambleWord(shuffleArrayInit[0])
    return{ 
        words: shuffleArrayInit,  
        currentWord: shuffleArrayInit[0],
        scrambledWord: scrambleWordInit,
        guess: "",
        points: 0,
        errorCounter: 0,
        maxAllowErrors: 3,
        skipCounter: 0,
        maxSkips: 3,    
        isGameOver: false,
        totalWords: shuffleArrayInit.length
    }
}

export const scrambledWordReducer = (state: ScrambleWordsState, action: ScrambleWordsAction): ScrambleWordsState => {
    switch (action.type) {
        case "SET_GUESS": {
            return {
                ...state,
                guess: action.payload.trim().toUpperCase()
            }
        }
        case "CHECK_ANSWER": {
            if (state.currentWord === state.guess) {
                const newArray = state.words.slice(1)
                return {
                    ...state,
                    guess: "",
                    points: state.points + 1,
                    currentWord: newArray[0],
                    scrambledWord: scrambleWord(newArray[0]),
                    words: newArray
                }
            }

            if(state.errorCounter === 3) {
                return {
                    ...state,
                    isGameOver: true
                }
            }

            return {
                ...state,
                errorCounter: state.errorCounter + 1,
            }
        } case "SKIP_WORD" : {
            if (state.skipCounter !== state.maxSkips) {
                const nuevoArray = shuffleArray(state.words);
                return {
                    ...state,
                    words: nuevoArray,
                    skipCounter: state.skipCounter + 1,
                    currentWord: nuevoArray[0],
                    scrambledWord: scrambleWord(nuevoArray[0])
                }
            }
            return {
                ...state,
            }
        } case "START_NEW_GAME": {
            return action.payload
        }

        default: 
            return state
    }
}