import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { fetchData } from '@/constants/fetchData';
import { ThemedText } from '@/components/ThemedText';
import { AddToStatisticsButtonProps } from '@/interfaces/allInterfaces';

const AddToStatisticsButton: React.FC<AddToStatisticsButtonProps> = ({
  userId,
  dishId,
}) => {
  const [added, setAdded] = useState(false);

  const handleAddToStatistics = async () => {
    try {
      const body = {
        user_id: userId,
        dish_id: dishId,
      };
      const response = await fetchData('statistics/add', 'POST', body);
      if (response) {
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
      }
    } catch (error) {
      console.error('Error adding dish to statistics:', error);
    }
  };

  return (
    <TouchableOpacity onPress={handleAddToStatistics} disabled={added}>
      <ThemedText type="viewAll">
        {added ? 'Added ✓' : 'Add to Statistics'}
      </ThemedText>
    </TouchableOpacity>
  );
};

export default AddToStatisticsButton;
