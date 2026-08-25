// App.js — главный компонент приложения (пост о развитии ИИ)

import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  StatusBar,
} from 'react-native';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import * as Clipboard from 'expo-clipboard';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

// Импортируем стили из отдельного файла
import { styles } from './styles';

// --- ЭКРАН ПОСТА ---
const PostScreen = ({ onNavigateToAuthor }) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(42);
  const [shareMenuVisible, setShareMenuVisible] = useState(false);

  const scale = useSharedValue(1);

  const handleLike = () => {
    const newLiked = !liked;

    setLiked(newLiked);

    setLikes((prevLikes) =>
      newLiked ? prevLikes + 1 : prevLikes - 1
    );

    scale.value = withSpring(1.5, { damping: 8 }, () => {
      scale.value = withSpring(1, { damping: 12 });
    });
  };

  const shareText =
    '🚀 Будущее ИИ: тренды 2026\n\nМультимодальность, агентные системы, безопасность и ИИ для научных открытий.';

  const handleCopy = async () => {
    await Clipboard.setStringAsync(shareText);
    setShareMenuVisible(false);
  };

  const openShareLink = async (url, serviceName) => {
    try {
      const supported = await Linking.canOpenURL(url);

      if (!supported) {
        alert(`Не удалось открыть ${serviceName}.`);
        return;
      }

      await Linking.openURL(url);
      setShareMenuVisible(false);
    } catch (error) {
      console.log(`Ошибка при открытии ${serviceName}: `, error);
      alert(`Не удалось открыть ${serviceName}.`);
    }
  };

  const handleGmail = async () => {
    const url =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&su=${encodeURIComponent('🚀 Будущее ИИ: тренды 2026')}` +
    `&body=${encodeURIComponent(shareText)}`;

    await openShareLink(url, 'Gmail');
  };

  const handleYandexMail = async () => {
    await Linking.openURL('https://mail.yandex.ru/');
    setShareMenuVisible(false);
  };

  const handleTelegram = async () => {
    const url =
      `https://t.me/share/url?url=${encodeURIComponent(shareText)}`;
  
    await openShareLink(url, 'Telegram');
  };
  
  const handleWhatsApp = async () => {
    const url =
      `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  
    await openShareLink(url, 'WhatsApp');
  };

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🚀 Будущее ИИ: тренды 2026</Text>

      <Image
        source={require('./images/AI_future-banner1.webp')}
        style={styles.image}
        resizeMode="cover" // contain/ stretch
        onError={() => console.log('Ошибка загрузки изображения')}
      />

      <Text style={styles.content}>
        Искусственный интеллект продолжает менять наш мир. В 2026 году мы видим
        взрывное развитие генеративных моделей, автономных агентов и
        мультимодальных систем. Компании внедряют ИИ для оптимизации бизнес-процессов,
        а разработчики создают новые инструменты на основе больших языковых моделей.
        {'\n\n'}
        Ключевые тренды:
        {'\n'}• Мультимодальность (текст, изображения, видео)
        {'\n'}• Агентные системы, выполняющие сложные задачи
        {'\n'}• Улучшение интерпретируемости и безопасности
        {'\n'}• ИИ для научных открытий (медицина, материаловедение)
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity onPress={handleLike} style={styles.likeButton}>
          <Animated.Text style={[styles.heartIcon, heartStyle]}>❤️</Animated.Text>
          <Text style={styles.likeCount}>{likes}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.shareButton}
          onPress={() => setShareMenuVisible(true)}
        >
          <Text style={styles.shareText}>📤 Поделиться</Text>
        </TouchableOpacity>
      </View>

      {shareMenuVisible && (
        <View style={styles.shareMenu}>
          <Text style={styles.shareMenuTitle}>Поделиться постом</Text>

          <TouchableOpacity
            style={styles.shareMenuItem}
            onPress={handleGmail}
          >
            <Text style={styles.shareMenuItemText}>
              📧 Gmail
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shareMenuItem}
            onPress={handleYandexMail}
          >
            <Text style={styles.shareMenuItemText}>
              📨 Яндекс Почта
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shareMenuItem}
            onPress={handleTelegram}
          >
            <Text style={styles.shareMenuItemText}>
              ✈️ Telegram
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shareMenuItem}
            onPress={handleWhatsApp}
          >
            <Text style={styles.shareMenuItemText}>
              💬 WhatsApp
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shareMenuItem}
            onPress={handleCopy}
          >
            <Text style={styles.shareMenuItemText}>
            📋 Копировать текст
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shareMenuCancel}
            onPress={() => setShareMenuVisible(false)}
          >
            <Text style={styles.shareMenuCancelText}>Отмена</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity
        style={styles.authorButton}
        onPress={onNavigateToAuthor}
      >
        <Text style={styles.authorButtonText}>📖 Об авторе</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

// --- ЭКРАН "ОБ АВТОРЕ" ---
const AuthorScreen = ({ onNavigateBack }) => {
  return (
    <SafeAreaView style={styles.authorContainer}>
      <Text style={styles.authorEmoji}>👩‍💻</Text>

      <Text style={styles.authorTitle}> Об авторе</Text>

      <Text style={styles.authorSubtitle}>
        Business Informatics Student
      </Text>

      <Text style={styles.authorText}>
        Этот проект создан в рамках практики разработки
        мобильных интерфейсов на React Native.
      </Text>

      <View style={styles.technologyBlock}>
        <Text style={styles.technologyTitle}>
          🛠 Технологии:
        </Text>

        <Text style={styles.technologyText}>
          React Native
        </Text>

        <Text style={styles.technologyText}>
          Expo
        </Text>

        <Text style={styles.technologyText}>
          JavaScript
        </Text>

        <Text style={styles.technologyText}>
          Reanimated
        </Text>

      </View>
      
      <TouchableOpacity style={styles.backButton} onPress={onNavigateBack}>
        <Text style={styles.backButtonText}>← Назад к посту</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

// --- ГЛАВНЫЙ КОМПОНЕНТ (обёрнут в SafeAreaProvider) ---
export default function App() {
  const [showAuthor, setShowAuthor] = useState(false);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        {showAuthor ? (
          <AuthorScreen onNavigateBack={() => setShowAuthor(false)} />
        ) : (
          <PostScreen onNavigateToAuthor={() => setShowAuthor(true)} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
