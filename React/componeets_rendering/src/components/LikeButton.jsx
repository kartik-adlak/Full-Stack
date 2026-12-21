const LikeButton = () => {

    function handleLike() {
        console.log("Post Liked!!!");
    }

    function handleFollow() {
        console.log("You are now Following!!");
    }

    function hanndleShare() {
        console.log("Post Shared!!");
        
    }
  return (
<> 
<div className="flex items-center gap-4">
    <button 
      onClick={handleLike}
      className="flex items-center gap-2 rounded-full bg-pink-100 px-6 py-3 text-pink-600 font-semibold hover:bg-pink-200 hover:scale-105 transition-all duration-200"
    >
    
      ❤️ Like
    </button>



    <button
        onClick={handleFollow}
        className="flex items-center gap-2 rounded-full bg-blue-100 px-6 py-3 text-blue-600 font-semibold hover:bg-blue-200 hover:scale-105 transition-all duration-200"
    >
        <span>＋</span>
        Follow
    </button>


    <button
        onClick={hanndleShare}
        className="flex items-center gap-2 rounded-full bg-green-100 px-6 py-3 text-green-600 font-semibold hover:bg-green-200 hover:scale-105 transition-all duration-200"
    >
        ↗ Share
    </button>
</div>
</>
  )
}

export default LikeButton