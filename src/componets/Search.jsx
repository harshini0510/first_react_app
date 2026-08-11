import React from 'react';

const Search =({searchTerm,setSearchTerm})=>{
    return(
        <div className="search">
            <div>
                <img src="search.png" alt="search" className="w-10 h-10" style={{
          width: "24px",
          height: "24px",
          objectFit: "contain",
        }}/>
                <input type="text" placeholder="Search movies..." value="{searchTerm}" className="bg-transparent border-b border-white focus:outline-none focus:ring-0" value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} />

            </div>
        </div> 
              
    );
}
export default Search;