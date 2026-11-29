import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LanguageId } from '../state/AdventContext';
import { fonts } from '../theme/tokens';

const choices=[{id:'uk',title:'Українська',detail:'Читати українською'},{id:'en',title:'English',detail:'Read in English'},{id:'ru',title:'Русский',detail:'Читать на русском'}] as const;
export function StartupLanguage({language,onContinue}:{language:LanguageId;onContinue:(language:LanguageId)=>Promise<void>}){
  const [selected,setSelected]=useState(language);
  const [busy,setBusy]=useState(false);
  const labels={uk:{title:'Оберіть мову',continue:'Продовжити',hint:'Мову можна змінити під час читання.'},en:{title:'Choose your language',continue:'Continue',hint:'You can change the language while reading.'},ru:{title:'Выберите язык',continue:'Продолжить',hint:'Язык можно изменить во время чтения.'}}[selected];
  return <SafeAreaView style={styles.overlay}>
    <ScrollView contentContainerStyle={styles.scroll}><View style={styles.content}>
      <Text style={styles.star}>✦</Text><Text style={styles.brand}>Advent Calendar</Text>
      <Text accessibilityRole="header" style={styles.title}>{labels.title}</Text>
      {choices.map(choice=><Pressable key={choice.id} accessibilityRole="radio" accessibilityLabel={choice.title} accessibilityState={{checked:choice.id===selected}} onPress={()=>setSelected(choice.id)} style={[styles.choice,choice.id===selected&&styles.selected]}><View><Text style={styles.name}>{choice.title}</Text><Text style={styles.detail}>{choice.detail}</Text></View><Text style={styles.check}>{choice.id===selected?'✓':'○'}</Text></Pressable>)}
      <Pressable accessibilityRole="button" disabled={busy} onPress={()=>{setBusy(true);void onContinue(selected).finally(()=>setBusy(false));}} style={[styles.continue,busy&&{opacity:.5}]}><Text style={styles.continueText}>{labels.continue} →</Text></Pressable>
      <Text style={styles.hint}>{labels.hint}</Text>
    </View></ScrollView>
  </SafeAreaView>;
}
const styles=StyleSheet.create({overlay:{...StyleSheet.absoluteFillObject,backgroundColor:'#101A3A',zIndex:90},scroll:{flexGrow:1,justifyContent:'center',padding:24},content:{width:'100%',maxWidth:440,alignSelf:'center'},star:{color:'#f5d78f',fontSize:50,textAlign:'center'},brand:{color:'#f5d78f',fontFamily:fonts.heading,fontSize:24,textAlign:'center',marginBottom:28},title:{fontFamily:fonts.headingBold,color:'#fff8e8',fontSize:28,textAlign:'center',marginBottom:24},choice:{minHeight:76,borderWidth:1,borderColor:'#4c5873',borderRadius:18,padding:16,marginBottom:12,flexDirection:'row',alignItems:'center',justifyContent:'space-between',backgroundColor:'#1a294a'},selected:{borderColor:'#f5d78f',backgroundColor:'#293b5a'},name:{color:'#fff8e8',fontFamily:fonts.bodyBold,fontSize:19},detail:{color:'#c6d0df',fontFamily:fonts.body,fontSize:13,marginTop:4},check:{color:'#f5d78f',fontSize:24},continue:{minHeight:52,marginTop:14,borderRadius:26,backgroundColor:'#f5d78f',alignItems:'center',justifyContent:'center'},continueText:{color:'#101a3a',fontFamily:fonts.bodyBold,fontSize:17},hint:{color:'#c6d0df',fontFamily:fonts.body,fontSize:13,textAlign:'center',marginTop:18}});
