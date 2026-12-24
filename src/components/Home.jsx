import axios from "axios"
import { useEffect, useState } from "react"

export default function Home() {

    const [profile, setProfile] = useState({})
    const [gitId, setGitId] = useState("")
    const [loading, setLoading] = useState(false)
    const [clicked,setClicked]=useState("repositories")
    const [repoData,setRepoData]=useState([]);
    const [repoCount,setRepoCount]=useState(0);
    const [followersData,setFollowersData]=useState([])
    const [followingsData,setFollowingsData]=useState([])
    const [error,setError]=useState(false)

    const handleSearch = async (event) => {
        event.preventDefault();
        if(gitId){
            setError(false)
            setFollowersData([]);
            setFollowersData([]);
            setRepoData([]);
            setLoading(true);
            const response = await axios.get(`https://api.github.com/users/${gitId}`)
            setProfile({avatar_url:response.data.avatar_url,user:response.data.login,followers:response.data.followers,following:response.data.following})
            setLoading(false)
            loadRepositories();
        }else{
            setError(true)
        }
    }

    const loadRepositories = async () => {
        setClicked("repositories");
        setFollowersData([]);
        setFollowingsData([]);
        setLoading(true);
        const response=await axios.get(`https://api.github.com/users/${gitId}/repos`)
        setRepoData(response.data)
        setRepoCount(response.data.length)
        setLoading(false);
    }
    const loadFollowers = async () => {
        setClicked("followers");
        setRepoData([]);
        setFollowingsData([]);
        setLoading(true);
        const response=await axios.get(`https://api.github.com/users/${gitId}/followers`)
        setFollowersData(response.data)
        setLoading(false)
    }
    const loadFollowings = async () => {
        setClicked("followings");
        setFollowersData([]);
        setRepoData([]);
        setLoading(true);
        const response=await axios.get(`https://api.github.com/users/${gitId}/following`)
        setFollowingsData(response.data)
        setLoading(false)
    }

    return (
        <div className="bg-slate-950 max-w-screen min-h-screen flex justify-center py-20">
            <div className="bg-[#111C32] p-3 rounded h-fit">
                <h1 className="font-bold text-2xl text-center mb-5 text-slate-50">Search Git Account</h1>
                <form className="relative h-fit rounded">
                    <input type="text" name="search" id="search" placeholder="Enter Git Id" className={`border-2 ${error&& "border-red-500"} outline-none rounded-md w-80 md:w-100  px-2 py-1 bg-slate-800 text-slate-300`} onChange={(event) => { setGitId(event.target.value) }} />
                    <button className="absolute top-0 right-0 bottom-0 p-1 rounded-r-md px-3 bg-blue-600 text-white cursor-pointer  overflow-hidden" onSubmit={()=>{handleSearch(event)}}>Search</button>
                </form>

                {profile.avatar_url &&
                    <>
                        <div className="flex justify-center">
                            <img src={profile.avatar_url} alt="avatar image" className="rounded mt-5 w-30" />
                        </div>


                        <div className="flex justify-center mt-5 mb-5 gap-1">
                            <button className={`px-2 py-1 w-25 ${clicked=='repositories'?"bg-blue-500":"bg-blue-400"} cursor-pointer text-white rounded-l-md`} onClick={loadRepositories}>Repositories <p>{repoCount}</p></button>
                            <button className={`px-2 py-1 w-25 ${clicked=='followers'?"bg-blue-500":"bg-blue-400"} cursor-pointer text-white`} onClick={loadFollowers}>Followers <p>{profile.followers}</p></button>
                            <button className={`px-2 py-1 w-25 ${clicked=='followings'?"bg-blue-500":"bg-blue-400"} cursor-pointer text-white rounded-r-md`} onClick={loadFollowings}>Follwings <p>{profile.following}</p></button>
                        </div>
                        {repoData &&
                            repoData.map((repo,index)=>(
                                <div key={index} className="flex justify-between p-2 border border-slate-700 gap-2 my-1 rounded-md">
                                    <p className="text-slate-300">{repo.name}</p>
                                    <a href={repo.svn_url}  className="text-blue-400">view repository</a>
                                </div>
                            ))
                        }

                        {followersData &&
                            followersData.map((data,index)=>(
                                <div key={index} className="flex justify-between p-2 border border-slate-700 gap-2 my-1 rounded-md">
                                    <div className="flex gap-3">
                                        <img src={data.avatar_url} width={20} alt="" />
                                        <p className="text-slate-300">{data.login}</p>
                                    </div>
                                    <a href={`https://github.com/${data.login}`}  className="text-blue-400">view profile</a>
                                </div>
                            ))
                        }

                        {followingsData &&
                            followingsData.map((data,index)=>(
                                <div key={index} className="flex justify-between p-2 gap-2 border border-slate-700 my-1 rounded-md">
                                    <div className="flex gap-3">
                                        <img src={data.avatar_url} width={20} alt="" />
                                        <p  className="text-slate-300">{data.login}</p>
                                    </div>
                                    <a href={`https://github.com/${data.login}`}  className="text-blue-400">view profile</a>
                                </div>
                            ))
                        }

                    </>
                }
                {loading && <p className="mt-5 text-center text-slate-300">Loading...</p>}
            </div>
        </div>
    )
} 
