import {useEffect, useState} from "react";
import type {IUserAllInfo} from "../interface";
import axios from "axios";
import {promis} from "../promise/promise.tsx";

interface UserProps {
    id: number;
}

export const User = ({id}: UserProps) =>{

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [user, setUser] = useState<IUserAllInfo>({} as IUserAllInfo)

    useEffect(() => {
        const fetcher = async () => {

            const user = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
            setUser(user.data)
            setLoading(true);
            setError('');

            try {
                await promis()

            } catch {
                setError('Сталася помилка при завантаженні');
            } finally {
                setLoading(false);
            }
        }
            fetcher()
        },[id])

    const {name, email, phone, username, address} = user;



    return(
        <>

            {error && <div style={{ color: 'red' }}>{error}</div>}
            {user &&  null}


            {loading ? (<div>Завантаження даних юзера...</div>) :(!error && <div style={{ backgroundColor: '#f0f0f0', padding: '20px' }}>
                <h3>{name}</h3>
                <p>Username: {username}</p>
                <p>Email: {email}</p>
                <p>Phone: {phone}</p>
                <p>City: {address?.city}</p>
                </div> )
            }

        </>
    )
}
