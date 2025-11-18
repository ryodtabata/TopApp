import { useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// Simple carousel component for pictures
const Carousel = ({ pictures }) => {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i === 0 ? pictures.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === pictures.length - 1 ? 0 : i + 1));
  return (
    <View style={styles.carouselContainer}>
      <TouchableOpacity onPress={prev} style={styles.arrowButton}>
        <Text style={styles.arrowText}>{'<'}</Text>
      </TouchableOpacity>
      <Image source={{ uri: pictures[index] }} style={styles.modalAvatar} />
      <TouchableOpacity onPress={next} style={styles.arrowButton}>
        <Text style={styles.arrowText}>{'>'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const Leaderboard = () => {
  const [selected, setSelected] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const people = [
    {
      id: '1',
      name: 'Ryo Tabata',
      pictures: [
        'https://randomuser.me/api/portraits/men/1.jpg',
        'https://randomuser.me/api/portraits/men/10.jpg',
        'https://randomuser.me/api/portraits/men/11.jpg',
      ],
      bio: 'App Adventurer. Loves building cool stuff!',
    },
    {
      id: '2',
      name: 'Jane Doe',
      pictures: [
        'https://randomuser.me/api/portraits/women/2.jpg',
        'https://randomuser.me/api/portraits/women/12.jpg',
        'https://randomuser.me/api/portraits/women/13.jpg',
      ],
      bio: 'Designer & Dreamer. Always up for a challenge.',
    },
    {
      id: '3',
      name: 'Alex Smith',
      pictures: [
        'https://randomuser.me/api/portraits/men/3.jpg',
        'https://randomuser.me/api/portraits/men/14.jpg',
        'https://randomuser.me/api/portraits/men/15.jpg',
      ],
      bio: 'Tech enthusiast. Gamer and pizza lover.',
    },
    {
      id: '4',
      name: 'Maria Garcia',
      pictures: [
        'https://randomuser.me/api/portraits/women/4.jpg',
        'https://randomuser.me/api/portraits/women/16.jpg',
        'https://randomuser.me/api/portraits/women/17.jpg',
      ],
      bio: 'Creative mind. Puzzle solver and traveler.',
    },
    {
      id: '5',
      name: 'Chris Lee',
      pictures: [
        'https://randomuser.me/api/portraits/men/5.jpg',
        'https://randomuser.me/api/portraits/men/18.jpg',
        'https://randomuser.me/api/portraits/men/19.jpg',
      ],
      bio: 'Code ninja. Enjoys hiking and coffee.',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Leaderboard</Text>
      <FlatList
        data={people}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => {
              setSelected(item);
              setModalVisible(true);
            }}
          >
            <Image source={{ uri: item.pictures[0] }} style={styles.avatar} />
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selected && (
              <>
                <Carousel pictures={selected.pictures} />
                <Text style={styles.modalName}>{selected.name}</Text>
                <Text style={styles.modalBio}>{selected.bio}</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={{ color: '#fff', fontWeight: 'bold' }}>
                    Close
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#222',
    alignSelf: 'center',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#ccc',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 16,
    borderWidth: 2,
    borderColor: '#eee',
  },
  name: {
    fontSize: 20,
    color: '#333',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    width: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  modalAvatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#eee',
  },
  modalName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  modalBio: {
    fontSize: 16,
    color: '#666',
    marginBottom: 18,
    textAlign: 'center',
  },
  closeButton: {
    backgroundColor: '#222',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 24,
  },
  carouselContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  arrowButton: {
    padding: 8,
  },
  arrowText: {
    fontSize: 28,
    color: '#222',
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
});

export default Leaderboard;
