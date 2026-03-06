function VideoPlayer({url}){

return(

<video width="100%" controls>

<source src={url} type="video/mp4"/>

</video>

)

}

export default VideoPlayer