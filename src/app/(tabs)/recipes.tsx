import { useMemo, useState } from 'react';
import { FlatList, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip, Chips, H1, RecipeRow, st, T } from '@/components/ui';
import { CATS, RECIPES, TIERS } from '@/lib/data';
import { isHidden, useStore } from '@/lib/store';
import { C } from '@/theme';

export default function Recipes() {
  const { s } = useStore();
  const [q, setQ] = useState('');
  const [tier, setTier] = useState(-1);
  const [cat, setCat] = useState('');
  const list = useMemo(() => {
    const qq = q.toLowerCase().trim();
    return RECIPES.filter(
      (r) => (tier < 0 || r.ti === tier) && (!cat || r.c === cat) && !isHidden(s, r) && (!qq || `${r.t} ${r.g.join(' ')}`.toLowerCase().includes(qq)),
    );
  }, [q, tier, cat, s]);
  const filtering = s.alMode === 'hide' && Object.values(s.al).some(Boolean);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.paper }} edges={['top']}>
      <FlatList
        data={list}
        keyExtractor={(r) => String(r.n)}
        renderItem={({ item }) => <RecipeRow r={{ ...item, mine: false }} />}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={20}
        ListHeaderComponent={
          <View>
            <H1>Recipes</H1>
            <TextInput value={q} onChangeText={setQ} placeholder="Search 300 recipes or an ingredient" placeholderTextColor={C.mute} style={[st.input, { marginBottom: 10 }]} accessibilityLabel="Search recipes" returnKeyType="search" />
            <Chips>
              {['All', ...TIERS.map((t) => t.name)].map((n, i) => (
                <Chip key={n} label={n} on={tier === i - 1} onPress={() => setTier(i - 1)} />
              ))}
            </Chips>
            <Chips>
              {['', ...CATS.map((c) => c.name)].map((c) => (
                <Chip key={c || 'all'} label={c || 'Every category'} on={cat === c} onPress={() => setCat(c)} />
              ))}
            </Chips>
            <T small mute>
              {list.length} recipes{filtering ? ' (allergy filter is hiding some)' : ''}
            </T>
          </View>
        }
        ListEmptyComponent={<T mute style={{ textAlign: 'center', padding: 24 }}>Nothing matches. Try another word.</T>}
      />
    </SafeAreaView>
  );
}
