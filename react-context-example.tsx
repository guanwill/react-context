//@ts-ignore
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface User {
    name?: string;
    email?: string;
}

interface Animal {
    name: number;
    color: number;
}

interface StoreState {
    user?: User | null;
    animal?: Animal | null
}

type Action =
    | { type: 'UPDATE_USER'; payload: User }
    | { type: 'UPDATE_ANIMAL'; payload: Animal };

interface StoreContextType {
    state: StoreState;
    dispatch: React.Dispatch<Action>;
}

const initialState: StoreState = {
    user: null,
    animal: null
};

const reducer = (state: StoreState, action: Action): StoreState => {
    switch (action.type) {
        case 'UPDATE_USER':
            return {
                ...state, 
                user: action.payload
            };
        case 'UPDATE_ANIMAL':
            return {
                ...state,
                animal: action.payload
            };
        default:
            return state;
    }
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <StoreContext.Provider value={{ state, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
};

const useStoreContext = () => {
    const context = useContext(StoreContext);
    if (context === undefined) {
        throw new Error('useStoreContext must be used within a StoreProvider');
    }
    return context;
};

// specific hooks
export const useUser = () => {
    const { state, dispatch } = useStoreContext();
    const setUser = (user: User) => dispatch({ type: 'UPDATE_USER', payload: user });
    return { user: state.user, setUser };
};

export const useAnimal = () => {
    const { state, dispatch } = useStoreContext();
    const updateAnimal = (animal: Animal) => dispatch({ type: 'UPDATE_ANIMAL', payload: animal });
    return { animal: state.animal, updateAnimal };
};
