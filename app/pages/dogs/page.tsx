"use client"

import Thumbnail from '@/app/components/thumbnail/thumbnail';
import { useDogHooks } from './hooks';
import Viewer from '@/app/components/viewer/viewer';

export default function DogsPage() {

    const { dogList, currentDog, favoriteList, handleSelect, handleFavorite } = useDogHooks();

    return (
        <>
            <div className='flex'>
                <div className='w-7/8 flex flex-col'>
                    <div className=''>
                        {currentDog && (
                            <Viewer
                                dog={currentDog}
                                handleFavorite={handleFavorite}
                            />
                        )}
                    </div>
                    <div className='flex space-x-2 p-6'>
                        {dogList.map((item, index) => (
                            <div key={index} className='w-1/10 h-7'><Thumbnail
                                key={index}
                                dog={item}
                                handleSelect={handleSelect}
                            /></div>

                        ))}
                    </div>
                </div>
                <div className='w-1/8 p-2 h-full overflow-y-auto'>
                    <div>Favorites</div>
                    <div className='flex flex-col space-y-2 px-2 py-1'>
                        {favoriteList.map((item, index) => (
                            <div key={index} className='flex space-x-2'>
                                <button className="bg-red-500 text-white font-2xl font-bold px-2 rounded-full h-6" onClick={() => handleFavorite(item)}>
                                    -
                                </button>
                                <Thumbnail
                                    key={index}
                                    dog={item}
                                    handleSelect={handleSelect}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}