import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { SectionList, StyleSheet, Text, View } from 'react-native';

// Typen definieren
type Contact = {
    name: string;
    phone: string;
    mail: string;
};

type Section = {
    title: string;
    data: Contact[];
};

const Profile = () => {
    const [sections, setSections] = useState<Section[]>([]);

    // Kontakte laden, wenn der Tab fokussiert wird
    useFocusEffect(
        useCallback(() => {
            loadContacts();
        }, [])
    );

    const loadContacts = async () => {
        try {
            const existingContactsString = await AsyncStorage.getItem('contacts');
            
            if (existingContactsString) {
                const contacts: Contact[] = JSON.parse(existingContactsString);
                
                if (Array.isArray(contacts)) {
                    // Kontakte alphabetisch sortieren
                    const sortedContacts = contacts.sort((a, b) => 
                        a.name.localeCompare(b.name)
                    );

                    // Kontakte nach Anfangsbuchstaben gruppieren
                    const groupedContacts: { [key: string]: Contact[] } = {};
                    
                    sortedContacts.forEach(contact => {
                        const firstLetter = contact.name[0].toUpperCase();
                        
                        if (!groupedContacts[firstLetter]) {
                            groupedContacts[firstLetter] = [];
                        }
                        
                        groupedContacts[firstLetter].push(contact);
                    });

                    // In SectionList-Format umwandeln
                    const sectionsData: Section[] = Object.keys(groupedContacts)
                        .sort()
                        .map(letter => ({
                            title: letter,
                            data: groupedContacts[letter]
                        }));

                    setSections(sectionsData);
                } else {
                    setSections([]);
                }
            } else {
                setSections([]);
            }
        } catch (error) {
            console.error('Fehler beim Laden:', error);
            setSections([]);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.headline}>Alle Kontakte</Text>
            <SectionList
                sections={sections}
                renderItem={({item}) => (
                    <View style={styles.itemContainer}>
                        <Text style={styles.itemName}>{item.name}</Text>
                        <Text style={styles.itemDetails}>{item.phone}</Text>
                        <Text style={styles.itemDetails}>{item.mail}</Text>
                    </View>
                )}
                renderSectionHeader={({section}) => (
                    <Text style={styles.sectionHeader}>{section.title}</Text>
                )}
                keyExtractor={(item, index) => item.name + index}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Keine Kontakte vorhanden</Text>
                }
            />
        </View>
    );
};

export default Profile;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 22,
    },
    sectionHeader: {
        paddingTop: 8,
        paddingLeft: 20,
        paddingRight: 10,
        paddingBottom: 8,
        fontSize: 18,
        fontWeight: 'bold',
        backgroundColor: 'rgba(247,247,247,1.0)',
    },
    itemContainer: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        marginLeft: 20,
    },
    itemName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    itemDetails: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    headline: {
        fontSize: 30,
        marginBottom: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 50,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#999',
    },
});