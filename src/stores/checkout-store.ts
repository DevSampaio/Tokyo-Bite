import { create } from "zustand";

type States = {
  name: string;
  address: {
    zipcode: string,
    street: string;
    number: string;
    complement?: string | undefined;
    district: string;
  }
}

type Actions = {
  setName: (name: States['name']) => void;
  setAddress: (address: States['address']) => void;
}

const initialState: States = {
  name: '',
  address: {
    zipcode: '',
    street: '',
    number: '',
    complement: '',
    district: '',
  }

}

export const useCheckoutStore = create<States & Actions>()(set => ({
    ...initialState,
    setName: (name) => set(state => ({...state,name})),
    setAddress: (address) => set(state => ({...state,address}))
}));




