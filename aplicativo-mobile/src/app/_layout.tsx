import { Tabs } from 'expo-router';

import { cores } from '@/estilos';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSecundario,
        tabBarLabelPosition: 'beside-icon',
        tabBarIcon: () => null,
        tabBarLabelStyle: { fontSize: 15, fontWeight: '600' },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Notas Fiscais' }} />
      <Tabs.Screen name="fornecedores" options={{ title: 'Fornecedores' }} />
    </Tabs>
  );
}
