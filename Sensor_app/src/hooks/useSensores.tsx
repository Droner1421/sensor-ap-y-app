import { sensorApi } from "../api/sensorApi";
import { useEffect, useState, useRef } from "react";
import { SensorResponse, SensorData } from "../interfaces/sensorInterface";

interface UseSensores {
    isLoading: boolean;
    sensores: SensorData[];
    LoadSensores: () => void;
}

export const useSensores = (): UseSensores => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [sensores, setSensores] = useState<SensorData[]>([]);
    const nextPageUrl = useRef("http://192.168.100.19:3000/api/dsm44/sensor/paginate?page=1&limit=10");

    const LoadSensores = async() => {
        if (isLoading) return; 
        setIsLoading(true);
        
        try {
            const respuesta = await sensorApi.get<SensorResponse>(nextPageUrl.current);
            nextPageUrl.current = respuesta.data.links?.next || nextPageUrl.current;
            setSensores((prevList) => [...prevList, ...respuesta.data.data]);
        } catch (error) {
            console.error("Error cargando sensores:", error);
        }
        
        setIsLoading(false);
    }

    useEffect(() => {
        LoadSensores();
    }, []);

    return {
        isLoading,
        sensores,
        LoadSensores    
    }
}
