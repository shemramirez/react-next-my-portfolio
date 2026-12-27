import { dictionaries, type Locale } from "@/locales";

export function getSkills(locale: Locale) {
  const copy = dictionaries[locale];
  return [
    {
      icon: "ios",
      category: copy.skills.ios,
      details: "Swift, UIKit, SwiftUI, Objective-C, Core NFC, Keychain, Face ID, Touch ID",
    },
    {
      icon: "frontend",
      category: copy.skills.frontend,
      details: "React Native, React, TypeScript, JavaScript",
    },
    {
      icon: "backend",
      category: copy.skills.backend,
      details: copy.skills.backendTools,
    },
    {
      icon: "architecture",
      category: copy.skills.architecture,
      details: "MVVM, MVC, VIPER, Clean Architecture",
    },
    {
      icon: "storage",
      category: copy.skills.storage,
      details: "SQLite, AsyncStorage",
    },
    {
      icon: "tools",
      category: copy.skills.tools,
      details: "Xcode, Android Studio, Git, Gitea, Sourcetree, CocoaPods, Firebase, TestFlight",
    },
    {
      icon: "testing",
      category: copy.skills.testing,
      details: copy.skills.testingTools,
    },
    {
      icon: "cloud",
      category: copy.skills.cloud,
      details: "Microsoft Azure, App Store Connect, Google Play",
    },
  ];
}
