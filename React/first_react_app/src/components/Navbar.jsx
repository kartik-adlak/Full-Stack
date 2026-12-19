function Navbar() {
    return(
        <nav className="bg-gray-900 p-5 text-white">
            <div className="flex items-center justify-between">
                 
                 <h1 className="text-2xl font-bold">Kartik</h1>

                 <div className="flex gap-6">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                 </div>

            </div>
        </nav>
    )
}

export default Navbar