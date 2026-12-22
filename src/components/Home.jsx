```jsx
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
        <div className="bg-[#0B1120] max-w-screen min-h-screen flex justify-center py-20">
            <div className="bg-[#151F32] p-5 rounded-xl h-fit border border-[#293750] shadow-2xl">
                <h1 className="font-bold text-2xl text-center mb-5 text-white">Search Git Account</h1>
                <form className="relative h-fit rounded">
                    <input type="text" name="search" id="search" placeholder="Enter Git Id" className={`border-2 ${error&& "border-red-500"} border-[#334155] bg-[#0F172A] text-white placeholder:text-slate-400 outline-none rounded-md w-80 md:w-100 px-2 py-2 focus:border-blue-400`} onChange={(event) => { setGitId(event.target.value) }} />
                    <button className="absolute top-0 right-0 bottom-0 p-1 rounded-r-md px-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold cursor-pointer overflow-hidden" onClick={handleSearch}>Search</button>
                </form>

                {profile.avatar_url &&
                    <>
                        <div className="flex justify-center bg-[#1E293B] rounded-xl border border-[#334155] mt-5 py-4">
                            <img src={profile.avatar_url} alt="avatar image" className="rounded-full mt-2 w-30 border-4 border-blue-500 shadow-lg" />
                        </div>

                        <div className="flex justify-center mt-5 mb-5 gap-1">
                            <button className={`px-2 py-2 w-25 text-sm font-semibold text-white ${clicked=='repositories'?"bg-blue-600":"bg-[#334155] hover:bg-[#475569]"} cursor-pointer rounded-l-md`} onClick={loadRepositories}>Repositories <p className="text-lg">{repoCount}</p></button>
                            <button className={`px-2 py-2 w-25 text-sm font-semibold text-white ${clicked=='followers'?"bg-blue-600":"bg-[#334155] hover:bg-[#475569]"} cursor-pointer`} onClick={loadFollowers}>Followers <p className="text-lg">{profile.followers}</p></button>
                            <button className={`px-2 py-2 w-25 text-sm font-semibold text-white ${clicked=='followings'?"bg-blue-600":"bg-[#334155] hover:bg-[#475569]"} cursor-pointer rounded-r-md`} onClick={loadFollowings}>Follwings <p className="text-lg">{profile.following}</p></button>
                        </div>
                        {repoData &&
                            repoData.map((repo,index)=>(
                                <div key={index} className="flex justify-between items-center p-3 bg-[#1E293B] border border-[#334155] my-2 rounded-lg hover:border-blue-500 transition-colors">
                                    <p className="text-slate-100 font-medium">{repo.name}</p>
                                    <a href={repo.svn_url} className="text-blue-400 hover:text-blue-300 font-medium">view repository</a>
                                </div>
                            ))
                        }

                        {followersData &&
                            followersData.map((data,index)=>(
                                <div key={index} className="flex justify-between items-center p-3 bg-[#1E293B] border border-[#334155] my-2 rounded-lg hover:border-blue-500 transition-colors">
                                    <div className="flex gap-3 items-center">
                                        <img src={data.avatar_url} className="rounded-full border border-slate-500" width={28} alt="" />
                                        <p className="text-slate-100">{data.login}</p>
                                    </div>
                                    <a href={`https://github.com/${data.login}`} className="text-blue-400 hover:text-blue-300 font-medium">view profile</a>
                                </div>
                            ))
                        }

                        {followingsData &&
                            followingsData.map((data,index)=>(
                                <div key={index} className="flex justify-between items-center p-3 bg-[#1E293B] border border-[#334155] my-2 rounded-lg hover:border-blue-500 transition-colors">
                                    <div className="flex gap-3 items-center">
                                        <img src={data.avatar_url} className="rounded-full border border-slate-500" width={28} alt="" />
                                        <p className="text-slate-100">{data.login}</p>
                                    </div>
                                    <a href={`https://github.com/${data.login}`} className="text-blue-400 hover:text-blue-300 font-medium">view profile</a>
                                </div>
                            ))
                        }

                    </>
                }
                {loading && <p className="mt-5 text-center text-blue-400 font-medium">Loading...</p>}
            </div>
        </div>
    )
}
```
