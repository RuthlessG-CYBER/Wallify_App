import { View, Text, Image, ScrollView, ImageBackground, TouchableOpacity } from 'react-native';
import React from 'react';
import './global.css';

export default function App() {
  const images = [
    { id: 1, uri: 'https://i.pinimg.com/736x/6d/1e/fb/6d1efb5302afaae6e60562304e72dee0.jpg' },
    { id: 2, uri: 'https://i.pinimg.com/736x/17/93/34/1793342ba6b8cb9425b415a9c714cfda.jpg' },
    { id: 3, uri: 'https://i.pinimg.com/736x/17/a0/50/17a050a7ff186dd71f1f9883dc35d97c.jpg' },
    { id: 4, uri: 'https://i.pinimg.com/736x/42/c4/a3/42c4a3f5de1430735bbeab894d93b713.jpg' },
    { id: 5, uri: 'https://i.pinimg.com/736x/6d/1e/fb/6d1efb5302afaae6e60562304e72dee0.jpg' },
    { id: 6, uri: 'https://i.pinimg.com/736x/41/7f/28/417f28fc7dbfe89e373c05bb8cf9b4eb.jpg' },
    { id: 7, uri: 'https://i.pinimg.com/736x/2a/c3/9b/2ac39b7a78c10756ee6431203a986655.jpg' },
    { id: 8, uri: 'https://i.pinimg.com/736x/36/83/ca/3683ca27b6b3449d0a5ced14306c53f3.jpg' },
    { id: 9, uri: 'https://i.pinimg.com/736x/cc/05/f3/cc05f32ba462b6c4ad09dab09b534e61.jpg' },
  ];

  const leftColumn = images.filter((_, i) => i % 2 === 0);
  const rightColumn = images.filter((_, i) => i % 2 !== 0);
  
  

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex flex-row items-center mt-12 mx-5 gap-5">
        <View className="flex items-center rounded-2xl shadow bg-white p-2">
          <Image
            source={{ uri: 'https://i.pinimg.com/736x/69/af/fd/69affdc4cc129179ed0939bd454d96af.jpg' }}
            className="w-12 h-12"
          />
        </View>

        <View className="flex-1 rounded-2xl shadow bg-black p-2">
          <View className="flex flex-row items-center justify-end">
            <Text className="text-lg mr-5 text-white">Profile</Text>
            <Image
              source={{ uri: 'https://i.pinimg.com/474x/d6/e1/62/d6e162bc6d08572c6ddfad33e6b31ef4.jpg' }}
              className="w-12 h-12 rounded-full"
            />
          </View>
        </View>
      </View>

      {/* Title */}
      <Text className="text-3xl font-bold text-black mt-5 mx-5">Welcome, Soumya!</Text>

      {/* Divider */}
      <View className="h-[1px] bg-black mt-2 mx-2" />

      {/* Image Grid */}
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 bg-white p-3">
        <View className="flex flex-row justify-between gap-3">
          {/* Left Column */}
          <View className="flex-1 mb-3">
            {leftColumn.map((img) => (
              <ImageBackground
                key={img.id}
                source={{ uri: img.uri }}
                className="rounded-2xl overflow-hidden mb-3 h-64 justify-end"
                resizeMode="cover"
              >
                <TouchableOpacity className="bg-white/90 self-end m-3 px-3 py-2 rounded-xl shadow">
                  <Text className="font-bold text-black">Download</Text>
                </TouchableOpacity>
              </ImageBackground>
            ))}
          </View>

          {/* Right Column */}
          <View className="flex-1 mb-3">
            {rightColumn.map((img) => (
              <ImageBackground
                key={img.id}
                source={{ uri: img.uri }}
                className="rounded-2xl overflow-hidden mb-3 h-80 justify-end"
                resizeMode="cover"
              >
                <TouchableOpacity className="bg-white/90 self-end m-3 px-3 py-2 rounded-xl shadow">
                  <Text className="font-bold text-black">Download</Text>
                </TouchableOpacity>
              </ImageBackground>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
