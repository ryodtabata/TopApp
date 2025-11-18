import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Swiper from 'react-native-deck-swiper';

export default function Profile() {
  const profile = {
    name: 'Ryo Tabata',
    job: 'Software Engineer',
    bio: 'Passionate about building great apps and learning new tech. Loves coffee and hiking.',
    image: 'https://randomuser.me/api/portraits/men/1.jpg', // Replace with your own image if desired
  };
  const cards = ['Skill 1', 'Skill 2', 'Skill 3', 'Skill 4', 'Skill 5'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: profile.image }} style={styles.avatar} />
        <View style={styles.info}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.job}>{profile.job}</Text>
        </View>
      </View>
      <Text style={styles.bio}>{profile.bio}</Text>
      <View style={styles.deckContainer}>
        <Swiper
          cards={cards}
          renderCard={(card) => (
            <View style={styles.card}>
              <Text style={styles.cardText}>{card}</Text>
            </View>
          )}
          stackSize={3}
          backgroundColor={'#f0f0f0'}
          cardVerticalMargin={20}
          containerStyle={styles.swiper}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginRight: 16,
    borderWidth: 2,
    borderColor: '#eee',
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
  },
  job: {
    fontSize: 18,
    color: '#666',
    marginTop: 4,
  },
  bio: {
    fontSize: 16,
    color: '#444',
    marginBottom: 24,
    marginLeft: 8,
  },
  deckContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swiper: {
    flex: 1,
    width: Dimensions.get('window').width - 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    flex: 0.85,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    elevation: 3,
  },
  cardText: {
    fontSize: 22,
    color: '#333',
  },
});
