import { Dog } from "@/app/constans/types";

interface ThumbnailProps {
  dog: Dog;
  handleSelect: (dog: Dog) => void;
}

const Thumbnail: React.FC<ThumbnailProps> = ({ dog, handleSelect }) => {
    return (
        <div 
            className="thumbnail" 
            onClick={() => handleSelect(dog)}
        >
            <img className='rounded-sm h-25 w-80 object-cover' src={dog.imgURL} alt={dog.breed} />
        </div>
    );
};

export default Thumbnail;