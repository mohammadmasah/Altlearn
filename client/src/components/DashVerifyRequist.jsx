import axios from 'axios';
import { useEffect } from 'react';
import { useState} from 'react'

function DashVerifyRequist() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async() => {
            const res = await axios.get("/api/admin/pending-users");

            setUsers(res.data);
        }
        fetchUsers();
    }, []);

    const approveUser = async (id) => {
        try {
            await axios.patch(`/api/admin/approve/${id}`);

            setUsers(
                users.filter(
                    (user) => user._id !== id
                )
            );

        } catch (error) {
            console.error(error);
        }
    }

    const rejectUser = async (id) => {
        try {
            await axios.patch(`/api/admin/reject/${id}`);

            setUsers(
                users.filter(
                    (user) => user._id !== id
                )
            );

            console.log("User rejected");
            
        } catch (error) {
            console.error(error);
            
        }
    }

    return(
        <><p></p></>
    )

}
export default DashVerifyRequist