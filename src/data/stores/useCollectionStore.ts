import { create } from 'zustand';
import { Collection } from '@/core/entities';

interface CollectionState {
    selectedCollection: Collection | null;
    setSelectedCollection: (collection: Collection | null) => void;
}

export const useCollectionStore = create<CollectionState>((set) => ({
    selectedCollection: null,
    setSelectedCollection: (collection) => set({ selectedCollection: collection }),
}));
