import staticTracks from "../../../track.json";
import './musicList.css'
import Avatar from '@mui/material/Avatar';

import { useEffect, useState } from "react";

function MusicList({setSelectSong}:{
    setSelectSong:any
}){
    const [searchInput,setSearchInput] = useState<string>('')
    const [tracks,setTrack] = useState(staticTracks)
    
    useEffect(()=>{
        const isSearching = searchInput.trim()!==''
        if(isSearching){
         const List = tracks.filter((song)=>song.title.toLowerCase().includes(searchInput.toLowerCase()))
         setTrack(List)
        }else{
            setTrack(staticTracks)
        }

    },[searchInput])


    return(
        <>
        
        <div className="musicLists-page">
            <div className="search-section">
                <input 
                type="text"
                value={searchInput}
                onChange={(e)=>setSearchInput(e.target.value)}
                />

            </div>
            <div className="lists">
            
            {tracks?(
            tracks.map((song)=>(
                <div className="musiclist" onClick={()=>setSelectSong(song)}>
                    <Avatar alt="img" src={song.localArt}sx={{ width: 56, height: 56, marginRight:5 }}/>
                    <h4>{song.title}</h4>
                </div> 
            ))):(
                <div className="NO-MUSIC">
                <h4>no music found</h4>
                </div>
            )}
            </div>
        </div>
        </>
    )

}
export default MusicList