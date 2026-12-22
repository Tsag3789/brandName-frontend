import {getUser} from "@/api/(access_token)/profile/user"
import Avatar from "./avatar"
import Inputs from "./inputs"
import { UserType } from "@/types/user/user"

export default async function Profile(){
    //fetch user's profile info



    return (
        <div className="relative flex flex-col gap-10">
            <Avatar />
            <Inputs />
        </div>
    )
}