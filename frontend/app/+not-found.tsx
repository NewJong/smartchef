import React from 'react';
import { useRouter } from 'expo-router';
import Button from '@/components/ui/Button';
import Content from '@/components/ui/Content';
import EmptyState from '@/components/ui/EmptyState';
import Screen from '@/components/ui/Screen';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <Screen>
      <Content>
        <EmptyState
          title="This page is off the menu"
          hint="The link is broken or the page has moved."
        >
          <Button title="Go to home" onPress={() => router.replace('/')} />
        </EmptyState>
      </Content>
    </Screen>
  );
}
