export interface TemperatureColor {
    color: string;
    lightColor: string;
    status: 'baja' | 'normal' | 'alta' | 'critica';
}

export const useTemperatureColor = (temperatura: number | undefined): TemperatureColor => {
    
    if (!temperatura) {
        return {
            color: '#808080',
            lightColor: '#E0E0E0',
            status: 'normal'
        };
    }

  
    if (temperatura < 50) {
    
        return {
            color: '#4A90E2',
            lightColor: '#B3D9FF',
            status: 'baja'
        };
    } else if (temperatura >= 50 && temperatura < 70) {
     
        return {
            color: '#4CAF50',
            lightColor: '#C8E6C9',
            status: 'normal'
        };
    } else if (temperatura >= 70 && temperatura < 90) {
        
        return {
            color: '#FF9800',
            lightColor: '#FFE0B2',
            status: 'alta'
        };
    } else {
      
        return {
            color: '#F44336',
            lightColor: '#FFCDD2',
            status: 'critica'
        };
    }
};
