import { useEffect, useState } from "react";
import { Dog } from "@/app/constans/types";
import { getMultipleRandomDog, getRandomDog } from "@/app/api/dogServices";

export const useDogHooks = () => {

    const [dogList, setDogList] = useState<Dog[]>([]);
    const [favoriteList, setFavoriteList] = useState<Dog[]>([]);
    const [currentDog, setCurrentDog] = useState<Dog | null>(null);

    useEffect(() => {
        const getDogs = async () => {
            const result = await getRandomDog();


            if (result.status == 200) {

                const breed = result.data.message.split("/")[4];
                const dog = { breed, imgURL: result.data.message, isFavorite: false };
                setCurrentDog(dog);
            }

            const resultMultiple = await getMultipleRandomDog(10);

            if (resultMultiple.status == 200) {

                const dogs = resultMultiple.data.message.map((url: string) => {
                    const breed = url.split("/")[4];
                    return { breed, imgURL: url, isFavorite: false };
                });
                setDogList(dogs);
            }
        }
        getDogs();
    }, []);


    const handleSelect = (dog: Dog) => {
        if (dog) {
            setCurrentDog(dog);
        }
    }

    const handleFavorite = (dog: Dog) => {
        if (dog) {
            if (!dog.isFavorite) {
                dog.isFavorite = true;
                setFavoriteList([...favoriteList, dog])
            }
            else {
                dog.isFavorite = false;
                setFavoriteList((prev) => prev.filter((item) => item !== dog));
            }
        }
    }

    return { dogList, currentDog, favoriteList, handleSelect, handleFavorite }
}