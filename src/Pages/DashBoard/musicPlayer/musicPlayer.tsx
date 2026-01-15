import './musicPlayer.css'
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutline';
import { useEffect, useState } from 'react';
import { Height } from '@mui/icons-material';
import useSound from "use-sound"; 
 


function MusicPlayer({selectSong}:{
    selectSong:any
}){
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(()=>{
        if(isPlaying){
            new Audio(selectSong?.localAudio).play()


        }else{
            new Audio(selectSong?.localAudio).pause()
        }
    },[])
    return (
        <>
        <div className="main-page">
            <div className="image">
                <img src={selectSong.localArt} height={600}/>

            </div>
            <div className="selector-section">
                <h3>{selectSong.title}</h3>
                {/* {isPlaying?(
                    <button className='play-pause' onClick={()=>setIsPlaying(!isPlaying)}>
                    <img src='/pause.png' alt='play' height={100} width={100} />
                    </button>
                    ):(
                    <button className='play-pause' onClick={()=>setIsPlaying(!isPlaying)} >
                    <img src='/play.png' alt='play' height={100} width={100} />
                    </button>
                    )} */}
                    <audio controls>
  <source src={selectSong?.localAudio} type="audio/mpeg"/>
  Your browser does not support the audio tag.
</audio>
                

            </div>
        </div>
        </>
    )

}
export default MusicPlayer