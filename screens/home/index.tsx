import { Grid, GridItem } from '@/components/ui/grid';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Home = () => {
  return (
    <View style={styles.header}>
      <SafeAreaView edges={['top']} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Grid
          className="gap-4"
          _extra={{
            className: 'grid-cols-9',
          }}
        >
          <GridItem
            className="bg-background-50 p-3 rounded-md text-center"
            _extra={{
              className: 'col-span-3',
            }}
          >
            <Text>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Praesentium officiis illum quisquam officia quaerat porro.
              Perferendis, alias! Officiis, assumenda culpa.
            </Text>
          </GridItem>
          <GridItem
            className="bg-background-10 p-3 rounded-md text-center"
            _extra={{
              className: 'col-span-3',
            }}
          >
            <Text>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum
              saepe vero, et aliquid non omnis sed molestiae aperiam ex impedit
              repellat dolor hic sapiente veritatis placeat labore cum
              necessitatibus. Minima.
            </Text>
          </GridItem>
          <GridItem
            className="bg-background-50 p-3 rounded-md text-center"
            _extra={{
              className: 'col-span-3',
            }}
          >
            <Text>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet rem
              consequuntur voluptas? Neque ipsa dolorem, asperiores inventore
              delectus nisi, accusantium vel ad ex, fugit nam impedit natus
              illum quae placeat eos quidem autem! Veniam sunt repellendus
              cumque error inventore maiores consequatur, deleniti dignissimos
              pariatur doloribus ratione eius dolorem expedita ut labore,
              quisquam, quod maxime. Eos explicabo, nesciunt doloremque totam
              ullam nihil iusto dolores obcaecati sint ipsum voluptate optio
              incidunt vitae laudantium corrupti officia tempore aliquam eum in
              veritatis molestiae quod neque unde praesentium. Quaerat aliquid
              voluptate aut, amet blanditiis excepturi harum commodi, sit eum
              eos illo ab illum non esse dolorem repellat dolores maxime nobis
              cum placeat iste iusto tenetur atque enim. Earum eligendi sapiente
              non aliquid. Rem eos ad consequuntur, tempora fuga accusantium vel
              harum reprehenderit inventore ratione deleniti velit facilis, esse
              eveniet dolorum officiis quas. Velit iusto labore officia harum.
              Aspernatur nam dolores pariatur corrupti. Animi, libero ipsum
              perferendis natus beatae debitis iste assumenda quod nihil itaque,
              tempora quisquam explicabo eaque. Numquam, dolor dolorem
              exercitationem, enim architecto saepe cumque quod, recusandae
              accusamus laudantium cupiditate. Cum, laborum! Ipsa porro optio
              corrupti earum dolore eius pariatur, molestiae quae ratione illo,
              asperiores quia ipsum laudantium! Omnis, magnam ut deleniti
              tempore magni excepturi, repudiandae maxime est deserunt amet
              dolorem veniam mollitia dolores recusandae illum dolor dignissimos
              ipsam velit. Ipsum fugit ab laudantium doloribus eum ea
              exercitationem molestias repellendus! Provident eos magni tempora
              fuga in, velit ad, illum reprehenderit id architecto iste labore
              dolorum? Fugit quo illo quibusdam, deleniti inventore nemo
              blanditiis consectetur corporis omnis et totam ad quam qui
              accusamus dignissimos ducimus exercitationem eius, vero vitae
              soluta! Qui nam unde vero quaerat non! Illo veritatis laboriosam
              hic cumque quo, facere sunt velit repellendus, aspernatur ratione
              eligendi aliquid, ex quaerat omnis? Facilis, voluptatibus.
              Impedit, accusantium molestiae? Facilis in cupiditate, error
              eligendi expedita asperiores.
            </Text>
          </GridItem>
        </Grid>
      </ScrollView>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  header: {
    flex: 1,
  },
  section1: {
    backgroundColor: 'red',
    flex: 1,
  },
  section2: {
    backgroundColor: 'blue',
    flex: 1,
  },
  section3: {
    backgroundColor: 'green',
    flex: 1,
  },
});
