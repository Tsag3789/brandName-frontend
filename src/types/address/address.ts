export type AddressType = {
  id: string;
  name: string;
  phone_number: string;
  city: string;
  district: string;
  khoroo: string;
  additional_info: string;
};

export type AddressInput = Omit<AddressType , "id">