import { getAddresses } from "@/api/(access_token)/address/address";
import AddressCard from "./address";
import { AddressType } from "@/types/address/address";
import AddAddressModal from "@/app/(private)/account/address/modal";
import AddAddress from "./modal";

export default function Address({
    addresses,
    address,
    setAddress,
    setAddresses,
}: {
    addresses: AddressType[];
    address: string;
    setAddress: React.Dispatch<React.SetStateAction<string>>;
    setAddresses: React.Dispatch<React.SetStateAction<AddressType[]>>;
}) {
    return (
        <div className="border border-custom-grey rounded-lg shadow-product">
            <h1 className="text-center font-black text-2xl py-2">
                Хаяг
            </h1>

            {addresses.length > 0 ? (
                <>
                    <div className="p-3 flex flex-col gap-3">
                        {addresses.map((item) => (
                            <AddressCard
                                key={item.id}
                                {...item}
                                selected={address === item.id}
                                setAddress={setAddress}
                            />
                        ))}
                    </div>

                    <AddAddress setAddresses={setAddresses} />
                </>
            ) : (
                <div className="rounded-xl py-12 text-center">
                    <p className="mb-4 text-sm text-neutral-500">
                        Та одоогоор хадгалсан хаяггүй байна.
                    </p>

                    <AddAddress setAddresses={setAddresses} />
                </div>
            )}
        </div>
    );
}
