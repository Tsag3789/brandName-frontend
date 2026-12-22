import { AddressType } from "@/types/address/address"; 

type AddressCardProps = AddressType & {
  selected: boolean;
  setAddress: React.Dispatch<React.SetStateAction<string>>;
};

export default function AddressCard({
  id,
  name,
  phone_number,
  city,
  district,
  khoroo,
  additional_info,
  selected,
  setAddress,
}: AddressCardProps) {
  return (
    <div
      onClick={() => setAddress(id)}
      className={`border rounded-lg p-4 cursor-pointer transition-all
        ${
          selected
            ? "border-2 border-black bg-gray-50"
            : "border-custom-grey hover:border-gray-400"
        }`}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-bold">{name}</h2>

        
      </div>

      <div className="mt-2 text-sm space-y-1">
        <p>{phone_number}</p>
        <p>
          {city}, {district}, {khoroo}
        </p>
        <p className="text-gray-500">{additional_info}</p>
      </div>
    </div>
  );
}