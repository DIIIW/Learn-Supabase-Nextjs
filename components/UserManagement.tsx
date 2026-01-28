"use client"

import {useState, useEffect, use} from "react"
import { createClient } from "@/lib/supabase/client";

export default function UserManagement() {
    const supabase = createClient();
    const [ users, setUsers ] = useState<any>([]);
    const [searchUser, setSearchUser] = useState<string>("");

    const [maxPage, setMaxPage] = useState<number>(1);
    const itemsPerPage = 2;
    const [page, setPage] = useState<number>(1);

    const userSupabaseQuery = () => {
      let query = supabase
      .from('users')
      .select('*', {count: 'exact'})

      if (searchUser) {
        query = query.like('fullname', `%${searchUser}%`)
      }

      query = query.range((page-1)*itemsPerPage, (page * itemsPerPage)-1)
      return query;
    }

    const fetchUsers = async () => {
      let { data, error, count } = await userSupabaseQuery();
      if (!data || error) {
        console.log("Error fetching users:", error)
      }
      setUsers(data || [])
      const calculatedMaxPage = Math.ceil((count || 0) / itemsPerPage);
      setMaxPage(calculatedMaxPage);
    } 

    useEffect(() => {
      fetchUsers()
    }, [page]) 

    const handleSearch = (e:React.ChangeEvent<HTMLInputElement>) => {
      setSearchUser(e.target.value);
      
    }

    const search = async () => {
      console.log("Searching for user:", searchUser);
      let { data, error, count } = await userSupabaseQuery();
      if (!data || error) {
        console.log("Error fetching users:", error)
      }
      setPage(1);
      setMaxPage(Math.ceil((count || 0) / itemsPerPage));
      setUsers(data)
    }

    return (
    <div className="animate-in flex-1 flex flex-col gap-20 px-3">
      <div className="flex gap-2 items-center">
        <input
          className="rounded-md px-4 py-2 bg-inherit border w-full"
          type="text"
          onChange={handleSearch}
        />
        <button onClick={search}>Search</button>
      </div>
      <main className="flex-1 flex flex-col gap-6">
        <table className="table-auto border-collapse border border-gray-200 w-full">
          <thead>
            <tr>
              <th className="border border-gray-200 px-4 py-2">ID</th>
              <th className="border border-gray-200 px-4 py-2">Full Name</th>
              <th className="border border-gray-200 px-4 py-2">Email</th>
              <th className="border border-gray-200 px-4 py-2">Telephone</th>
              <th className="border border-gray-200 px-4 py-2">Attachment</th>
            </tr>
          </thead>
          <tbody>
              {
                users.map((user: any) => (
                  <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.fullname}</td>
                  <td>{user.email}</td>
                  <td>{user.tel}</td>
                  <td>
                    { user.attachments && <a href={user.attachments}>Download file</a>}
                  </td>
              </tr>
                ))
              }

          </tbody>
        </table>
        <div className="px-5 py-5 flex flex-col xs:flex-row items-center xs:justify-between">
            <span className="text-xs xs:text-sm ">
              Page : {page} / {maxPage}
            </span>
            <div className="inline-flex mt-2 xs:mt-0">
              {page > 1 && (
                  <button
                  onClick={() => setPage(page > 1 ? page - 1 : 1)}
                  className="text-sm leading-none border border-solid font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1"
                  type="button"
                >
                  Previous
                </button>
              )}
              {page < maxPage && (
                  <button
                    onClick={() => setPage(page < maxPage ? page + 1 : maxPage)}
                    className="text-sm leading-none border border-solid font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1"
                    type="button"
                  >
                    Next
                  </button>
              )}
            </div>
        </div>
      </main>
    </div>
  )

}