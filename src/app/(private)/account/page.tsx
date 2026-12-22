import Profile from "./profile";
import Navs from "./navs";

export default function Account() {
    return (
        <div className="flex flex-col gap-4">
            <Profile />
            <Navs />
        </div>
    );
}
