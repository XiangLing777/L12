import React, {useState} from 'react';
import {View, Text, TextInput, Button} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data';

const Add = ({navigation}) => {
    const [name, setName] = useState('');
    const [num, setNum] = useState('');
    const [type, setType] = useState('Electric');


    return (
        <View>
            <Text></Text>
            <Text></Text>
            <Text>Name:</Text>
            <TextInput onChangeText={ (text) => setName(text)}></TextInput>
            <Text>Num:</Text>
            <TextInput onChangeText={ (text) => setNum(text)}></TextInput>

            <Picker onValueChange={(value) => setType(value)}>
                <Picker.Item label='Electric' value='Electric'/>
                <Picker.Item label='Water' value='Water'/>
            </Picker>


            <Button title='SUBMIT'
                    onPress={() => {
                        let newPokemon = {
                            name: name,
                            num: num,
                        };
                        let indexnum = 1;
                        if (type === "Electric") {
                            indexnum = 0;
                        }
                        datasource[indexnum].data.push(newPokemon);
                        navigation.navigate("Home");
                    }
                    }
            />
        </View>
    );
};

export default Add;