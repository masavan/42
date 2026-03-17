import { useState} from "react";
import {Users} from "./Users.tsx";
import {User} from "./User.tsx";




export const Component = () => {

     const [selectedId, setSelectedId] = useState<number | null>(null);



        return (
        <>
            { selectedId && <User id={selectedId}/>}
            <hr/>
            <Users onSelectUser={setSelectedId}/>
        </>
    )


}


