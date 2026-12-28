import { useState } from 'react';
import { View } from 'react-native';

import { Example } from '@/components/demo-screen';
import { Button } from '@/components/ui/button';
import { Chips } from '@/components/ui/chips';
import { Field } from '@/components/ui/field';
import { IconTile } from '@/components/ui/icon-tile';
import { LockIcon, UserIcon } from '@/components/ui/icons';
import { OtpInput } from '@/components/ui/otp-input';
import { PhoneField } from '@/components/ui/phone-field';
import { ProgressTile } from '@/components/ui/progress-tile';
import { SearchBar } from '@/components/ui/search-bar';
import { SelectRow } from '@/components/ui/select-row';
import { Text } from '@/components/ui/text';

export function FieldDemo() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('secret');

  return (
    <>
      <Field
        autoComplete="name"
        label="Your full name"
        onChangeText={setName}
        startSlot={<IconTile icon={UserIcon} tone="sunglow" />}
        value={name}
      />
      <Field
        label="Password"
        onChangeText={setPassword}
        secureTextEntry
        startSlot={<IconTile icon={LockIcon} tone="coral" />}
        value={password}
      />
      <Field
        defaultValue="abc"
        error="Use at least 8 characters."
        label="With an error"
        startSlot={<IconTile icon={LockIcon} tone="coral" />}
      />
      <Field editable={false} label="Not editable" value="Read only" />
      <Field label="نام کامل" />
    </>
  );
}

export function PhoneFieldDemo() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('+31');

  return (
    <>
      <PhoneField
        countryCode={code}
        flag={<Text className="text-base">{code === '+31' ? '🇳🇱' : '🇮🇷'}</Text>}
        label="Phone number"
        onChangeText={setPhone}
        onCountryPress={() => setCode(code === '+31' ? '+98' : '+31')}
        value={phone}
      />
      <PhoneField countryCode="+1" error="Enter a phone number." label="No flag, no list" />
    </>
  );
}

export function OtpInputDemo() {
  const [code, setCode] = useState('');
  const [completed, setCompleted] = useState('');

  return (
    <>
      <OtpInput onChangeText={setCode} onComplete={setCompleted} value={code} />
      <Text className="text-muted-foreground">Completed: {completed || 'not yet'}</Text>
      <Example title="With an error">
        <OtpInput error="That code is not right." onChangeText={() => {}} value="0349" />
      </Example>
    </>
  );
}

export function SearchBarDemo() {
  const [query, setQuery] = useState('');

  return (
    <>
      <SearchBar onChangeText={setQuery} onFilterPress={() => setQuery('')} value={query} />
      <SearchBar label="Search contacts" />
    </>
  );
}

export function SelectRowDemo() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <SelectRow
        expanded={expanded}
        label="Spa"
        onPress={() => setExpanded(!expanded)}
        startSlot={
          <ProgressTile color="--color-coral-300" value={72}>
            😴
          </ProgressTile>
        }
        value="$1200"
      />
      {expanded ? <Text>Your own content goes here.</Text> : null}
      <SelectRow
        label="Gym"
        startSlot={
          <ProgressTile color="--color-sunglow-300" value={52}>
            💪
          </ProgressTile>
        }
        value="$700"
      />
      <SelectRow label="Without a tile" value="$300" />
    </>
  );
}

export function ChipsDemo() {
  const [place, setPlace] = useState('all');
  const [category, setCategory] = useState('hot');
  const [food, setFood] = useState('cherry');

  return (
    <>
      <Example title="Default">
        <Chips
          accessibilityLabel="Place"
          className="-mx-8"
          contentContainerClassName="px-8"
          onValueChange={setPlace}
          options={[
            { value: 'all', label: 'All' },
            { value: 'party', label: 'Party', icon: '🎉' },
            { value: 'camping', label: 'Camping', icon: '🏕️' },
            { value: 'beach', label: 'Beach', icon: '🏖️' },
          ]}
          value={place}
        />
      </Example>
      <Example title="Pill">
        <Chips
          accessibilityLabel="Category"
          className="-mx-8"
          contentContainerClassName="px-8"
          onValueChange={setCategory}
          options={[
            { value: 'hot', label: 'Hot', icon: '🔥' },
            { value: 'women', label: 'Women', icon: '👚' },
            { value: 'men', label: 'Men', icon: '👕' },
            { value: 'shoes', label: 'Shoes', icon: '👟' },
          ]}
          value={category}
          variant="pill"
        />
      </Example>
      <Example title="Tile">
        <Chips
          accessibilityLabel="Food"
          className="-mx-8"
          contentContainerClassName="px-8"
          onValueChange={setFood}
          options={[
            { value: 'rice', label: 'Rice', icon: '🍚', tone: 'cobalt' },
            { value: 'cherry', label: 'Cherries', icon: '🍒', tone: 'coral' },
            { value: 'avocado', label: 'Avocado', icon: '🥑', tone: 'meadow' },
            { value: 'peach', label: 'Peach', icon: '🍑', tone: 'carrot' },
            { value: 'aubergine', label: 'Aubergine', icon: '🍆', tone: 'royal' },
          ]}
          value={food}
          variant="tile"
        />
      </Example>
    </>
  );
}

export function ProgressTileDemo() {
  const [value, setValue] = useState(35);

  return (
    <>
      <View className="flex-row justify-between">
        <ProgressTile color="--color-coral-300" label="Relax" value={72}>
          😴
        </ProgressTile>
        <ProgressTile color="--color-sunglow-300" label="Gym" value={52}>
          💪
        </ProgressTile>
        <ProgressTile label="Swimming" value={value}>
          💦
        </ProgressTile>
        <ProgressTile color="--color-royal-300" label="Bike" value={100}>
          🚲
        </ProgressTile>
      </View>
      <Button onPress={() => setValue(value >= 100 ? 0 : value + 35)} size="sm" variant="secondary">
        Change value
      </Button>
    </>
  );
}
