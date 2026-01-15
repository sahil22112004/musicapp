import staticTracks from "../../track.json";
import { useState } from "react";
import MusicList from './musicList/musicList'
import './dashboard.css'
import MusicPlayer from "./musicPlayer/musicPlayer";

function Dashboard(){
//    const [tracks, setTracks] = useState<any[]>(staticTracks);
   const [selectSong,setSelectSong] = useState<any>(null)
//    const tracks = staticTracks
    return (
        <>
        <header>
            <h1>hekko</h1>

        </header>
        <div className="musicPage">
        <div className="musicList">
            <MusicList setSelectSong={setSelectSong}/>

        </div>
        <div className="musicPlayer">
            {selectSong?(
                <MusicPlayer selectSong={selectSong}/>
            ):(
                <h3>Select your song</h3>
            )}

        </div>
        </div>

        </>
    )
}

export default Dashboard