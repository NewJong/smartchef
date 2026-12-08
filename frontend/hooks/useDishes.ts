import { fetchData } from "@/constants/fetchData";
import { Dish } from "@/interfaces/Dish";
import { Ingredient } from "@/interfaces/Ingredient";
import { useEffect, useState } from "react";

type DishEntry = { dish: Dish; ingredients: Ingredient[] };

let cachedDishes: DishEntry[] | null = null;
let inflight: Promise<DishEntry[] | null> | null = null;

const loadAllDishes = (): Promise<DishEntry[] | null> => {
    if (cachedDishes) return Promise.resolve(cachedDishes);
    if (!inflight) {
        inflight = fetchData("dishes").then((data) => {
            inflight = null;
            if (Array.isArray(data)) cachedDishes = data;
            return cachedDishes;
        });
    }
    return inflight;
};

const useDishes = () => {
    const [dishes, setDishes] = useState<DishEntry[]>(cachedDishes ?? []);
    const [loading, setLoading] = useState(!cachedDishes);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let alive = true;
        if (cachedDishes) return;
        loadAllDishes().then((data) => {
            if (!alive) return;
            if (data) setDishes(data);
            else setError("Error");
            setLoading(false);
        });
        return () => {
            alive = false;
        };
    }, []);

    return { dishes, loading, error };
};

export default useDishes;
