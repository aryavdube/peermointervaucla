import { currentAddress } from "../router";

const prefix = "peer-coaching:";

const store = {
  get(name: string) {
    const value = window.localStorage.getItem(prefix + name);
    return value === null ? undefined : { name, value };
  },
  set(name: string, value: string) {
    window.localStorage.setItem(prefix + name, value);
  },
  delete(name: string) {
    window.localStorage.removeItem(prefix + name);
  },
};

export const cookies = async () => store;
export const headers = async () =>
  new Headers({ "x-request-path": currentAddress() });
