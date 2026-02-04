import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

// 1. The Component Function
// "props" is a package of data sent from the parent (App.js).
// Here, we expect props.text to contain the task string.
const TaskItem = (props) => {

    return (
        <TouchableOpacity onPress={props.onToggle} onLongPress={props.onDelete} delayLongPress={500}>
            <View style={styles.item}>
                <View style={styles.itemLeft}>
                    <View style={[
                        props.isCompleted ? styles.squareCompleted : styles.square,
                        /* Override color based on priority if not completed */
                        !props.isCompleted && (
                            props.priority === 'High' ? { backgroundColor: '#FF8A8A' } :
                                props.priority === 'Medium' ? { backgroundColor: '#FFC069' } :
                                    { backgroundColor: '#55BCF6' } // Default Low
                        )
                    ]}></View>
                    <Text style={[styles.itemText, props.isCompleted && styles.itemTextCompleted]}>
                        {props.text}
                    </Text>
                </View>
                <View style={styles.circular}></View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    item: {
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    square: {
        width: 24,
        height: 24,
        backgroundColor: '#55BCF6',
        opacity: 0.4,
        borderRadius: 5,
        marginRight: 15,
    },
    squareCompleted: {
        width: 24,
        height: 24,
        backgroundColor: '#55BCF6',
        opacity: 1, // Full opacity when done
        borderRadius: 5,
        marginRight: 15,
    },
    itemText: {
        maxWidth: '80%',
    },
    itemTextCompleted: {
        maxWidth: '80%',
        textDecorationLine: 'line-through',
        color: '#C0C0C0',
    },
    circular: {
        width: 12,
        height: 12,
        borderColor: '#55BCF6',
        borderWidth: 2,
        borderRadius: 5,
    },
});

export default TaskItem;
