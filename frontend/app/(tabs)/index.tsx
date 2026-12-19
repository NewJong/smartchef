import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import CategoryMenu from '@/components/CategoryMenu';
import DishGrid, { DishGridSkeleton } from '@/components/dishes/DishGrid';
import HeroDish, { useHeroHeight } from '@/components/HeroDish';
import TimeDial, { ANY_TIME } from '@/components/TimeDial';
import Appear from '@/components/ui/Appear';
import Content from '@/components/ui/Content';
import Screen from '@/components/ui/Screen';
import ScreenHeader from '@/components/ui/ScreenHeader';
import Section from '@/components/ui/Section';
import Skeleton from '@/components/ui/Skeleton';
import StatusMessage from '@/components/ui/StatusMessage';
import TextLink from '@/components/ui/TextLink';
import { useDishes } from '@/hooks/useDishes';
import { useDishModal } from '@/hooks/useDishModal';
import { useResponsive } from '@/hooks/useResponsive';
import {
  filterDishes,
  getCategories,
  getMeal,
  inCategories,
} from '@/utils/dishes';

const QUICK_COUNT = { phone: 6, tablet: 6, desktop: 10 };

const dayNumber = () => Math.floor(Date.now() / 86_400_000);

export default function HomeScreen() {
  const router = useRouter();
  const { isPhone, select } = useResponsive();
  const heroHeight = useHeroHeight();
  const { dishes, loading, error } = useDishes();
  const { openDish, dishModal } = useDishModal();
  const [meal] = useState(() => getMeal(new Date().getHours()));
  const [ideaIndex, setIdeaIndex] = useState(dayNumber);
  const [minutes, setMinutes] = useState(30);

  const ideas = useMemo(() => {
    const suitable = inCategories(dishes, meal.categories);
    return suitable.length > 0 ? suitable : dishes;
  }, [dishes, meal]);
  const categories = useMemo(() => getCategories(dishes), [dishes]);

  const idea = ideas[ideaIndex % ideas.length];
  const maxTime = minutes === ANY_TIME ? undefined : minutes;
  const quickDishes = filterDishes(dishes, { maxTime });
  const count = select(QUICK_COUNT);

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ScreenHeader title={meal.question} />
        {error && <StatusMessage text={error} />}

        <Content style={isPhone && styles.edgeToEdge}>
          {idea ? (
            <HeroDish
              item={idea}
              onOpen={() => openDish(idea)}
              onNext={() => setIdeaIndex(ideaIndex + 1)}
            />
          ) : (
            loading && <Skeleton style={{ height: heroHeight }} />
          )}
        </Content>

        <Content style={styles.sections}>
          <Section
            title={maxTime ? `Ready in ${maxTime} minutes` : 'Take your time'}
            action={
              <TextLink
                title={`See all ${quickDishes.length || ''}`.trim()}
                onPress={() =>
                  router.navigate({
                    pathname: '/search',
                    params: { time: maxTime ?? '', category: '', sort: '' },
                  })
                }
              />
            }
          >
            <TimeDial value={minutes} onChange={setMinutes} />
            {loading ? (
              <DishGridSkeleton count={count} />
            ) : (
              <Appear key={minutes}>
                <DishGrid
                  items={quickDishes.slice(0, count)}
                  onPress={openDish}
                />
              </Appear>
            )}
          </Section>

          {categories.length > 0 && (
            <Section title="Or pick from the menu">
              <CategoryMenu
                categories={categories}
                onSelect={category =>
                  router.navigate({
                    pathname: '/search',
                    params: { category, time: '', sort: '' },
                  })
                }
              />
            </Section>
          )}
        </Content>
        <View style={styles.end} />
      </ScrollView>
      {dishModal}
    </Screen>
  );
}

const styles = StyleSheet.create({
  edgeToEdge: {
    paddingHorizontal: 0,
  },
  sections: {
    gap: 36,
    paddingTop: 28,
  },
  end: {
    height: 32,
  },
});
