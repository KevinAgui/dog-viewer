import { Dog } from "@/app/constans/types";

interface ViewerProps {
  dog: Dog;
  handleFavorite: (dog: Dog) => void;
}

const Viewer: React.FC<ViewerProps> = ({ dog, handleFavorite }) => {
    return (
        <div className='bg-gray-200 flex flex-col justify-center items-center py-6'>
            <img className='rounded-md h-96 w-96 object-contain p-6' src={dog?.imgURL} alt={dog?.breed} />
            <div>{dog?.breed}</div>
            <div className="cursor-pointer" onClick={()=>handleFavorite(dog)}>{dog?.isFavorite ? '❤️' : '🤍'}</div>
        </div>
    );
};

export default Viewer;