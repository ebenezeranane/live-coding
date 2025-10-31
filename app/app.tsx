import { Provider } from "react-redux";
import { store } from "@/src/store/configureStore";
import { StatusBar } from "expo-status-bar";
import TaskScreen from "./taskScreen";

export default function App(){
    return (
        <Provider store={store}  >

            <StatusBar style="light" />
                <TaskScreen />
                 
        </Provider>
    )
}