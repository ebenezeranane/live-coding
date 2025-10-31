import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import './global.css';

import { View, Text, Button, TextInput, FlatList, StyleSheet } from 'react-native';

import { addTask, deleteTask, updateTask, setFilter, setSearch, TasksState, } from '@/src/features/tasks/tasksSlice';

import { Task, TaskStatus } from '@/src/features/tasks/types';


export default function TaskScreen() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const tasksItems = useSelector((state: { tasks: TasksState }) => state.tasks.items);
    const dispatch = useDispatch();
    const [text, setText] = useState<string>('');


    useEffect(() => {
        const loadTasks = () => {
            setTasks(tasksItems);
        }

        loadTasks();
    }, [tasksItems]);


    const filterTasks = (status: TaskStatus | 'All') => {
        dispatch(setFilter(status));
    }

    const handleSearchTasks = (query: string) => {
        dispatch(setSearch(query));
    }

    const navigateToNewTaskScreen = () => {

    }




    const handleAddOrUpdateTask = () => {
        if (!text.trim()) {
            return;
        }
        dispatch(addTask(text.trim()))
    }


    return (
        <>
        <View className="w-full h-full bg-gray-900 flex flex-col"
         />




         <Button title="Add Task" onPress={handleAddOrUpdateTask} />  
         
         <TextInput 
            className="p-4 border-b border-gray-700"
            placeholder="search tasks..."
            value={text}
            onChangeText={handleSearchTasks}
         />

         { 
            tasks.length === 0 ? (
                <View className="flex-1 items-center justify-center">
                    <Text className="text-white text-lg">No tasks found</Text>
                </View>
            ) : null
         }

         <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <View className="p-4 border-b border-gray-700">
                    <Text className="text-white text-lg">{item.title}</Text>
                    <Text className="text-gray-400">{item.status}</Text>
                </View>
            )}
         />
        
        </>




    )





}