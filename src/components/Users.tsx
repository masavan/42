import {useEffect, useState} from "react";
import type {Iuser} from "../interface";
import {promis} from "../promise/promise.tsx";
import axios from "axios";

import './index.css'

interface UsersProps {
    onSelectUser: (id: number) => void;
}

export const Users = ({ onSelectUser }: UsersProps) => {

const [data, setData] = useState([] as Iuser[]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(false);

useEffect(() => {
    const fetcher = async () => {

        const user = await axios.get("https://jsonplaceholder.typicode.com/users");
        setData(user.data)
        setLoading(true);

    try {
        await promis()

    }catch {
        setError(true);
    }finally {
        setLoading(false);
    }
    }
    fetcher()
},[])


    return (
        <>
            <div className='container'>
                {/*{error && <Error message={error} />}*/}

                {error && <div style={{ color: 'red' }}>Сталася помилка</div>}
                {loading ? ( "Завантаження даних..." ) : (!error && ( data.map(({name, username, email, id})=>{
                        return (
                            <div key={id} className='user'>
                               <h3>Name: {name}</h3>
                                <p>Username: {username}</p>
                                <p>Email: {email}</p>

                                <button style={{ cursor: 'pointer' }} onClick={() => onSelectUser(id)}>Research him</button>
                            </div>
                        )
                    } )))
            }
            </div>
        </>
    )

}