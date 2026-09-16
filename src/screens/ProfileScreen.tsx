import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {useState} from "react";
import {getApiBaseUrl} from "../services/api/client";
import { Text, TextInput, View } from "react-native";
import { AgapButton } from "../components/common/AgapButton";
import { AgapCard } from "../components/common/AgapCard";
import { AgapHeader } from "../components/common/AgapHeader";
import { LoadingState } from "../components/common/LoadingState";
import { ScreenContainer } from "../components/common/ScreenContainer";
import { useServiceStatus } from "../hooks/useServiceStatus";
import type { RootStackParamList } from "../navigation/types";
import { useAppStore } from "../store/appStore";

type Nav = NativeStackNavigationProp<RootStackParamList>;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row items-center justify-between border-b border-[#243E69] py-2.5">
      <Text className="text-xs text-[#95AFD6]">{label}</Text>
      <Text className="max-w-[62%] text-right text-xs font-medium text-[#D8E7FF]">
        {value}
      </Text>
    </View>
  );
}

export function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  const { appMode, selectedSessionId, sessionDeviceFilter, connect } = useAppStore();
  const [url, setUrl] = useState(getApiBaseUrl());
  const [token, setToken] = useState("");
  const [connectionError, setConnectionError] = useState("");
  const { rootInfo, health, isLoading, refresh } = useServiceStatus();

  return (
    <ScreenContainer scrollable>
      <AgapHeader
        title="Profile"
        subtitle="App status, context, and preferences"
        rightLabel="You"
      />

      {isLoading ? <LoadingState label="Loading profile context..." /> : null}
      <AgapCard className="mb-4">
        <Text className="text-lg font-semibold text-[#F5F8FF]">Backend connection</Text>
        <Text className="mt-2 text-sm leading-6 text-[#B8C8E8]">Use your AgapAI backend address. On a phone, localhost refers to the phone itself. The token stays in memory until the app closes.</Text>
        <Text className="mt-4 mb-2 text-sm text-[#B8C8E8]">Backend URL</Text>
        <TextInput accessibilityLabel="Backend URL" value={url} onChangeText={setUrl} autoCapitalize="none" autoCorrect={false} keyboardType="url" className="rounded-xl border border-[#56749C] p-3 text-[#F5F8FF]" />
        <Text className="mt-4 mb-2 text-sm text-[#B8C8E8]">Access token (if required)</Text>
        <TextInput accessibilityLabel="Access token" value={token} onChangeText={setToken} autoCapitalize="none" autoCorrect={false} secureTextEntry className="rounded-xl border border-[#56749C] p-3 text-[#F5F8FF]" />
        {connectionError ? <Text accessibilityRole="alert" className="mt-2 text-[#FFADB1]">{connectionError}</Text> : null}
        <View className="mt-4"><AgapButton title="Connect to backend" onPress={() => {try {connect(url,token);} catch(error) {setConnectionError(error instanceof Error ? error.message : "Unable to configure connection.");}}} /></View>
      </AgapCard>


      <AgapCard>
        <Text className="text-[11px] uppercase tracking-[1px] text-[#8FAAD2]">
          Session Context
        </Text>
        <Row
          label="Selected Session"
          value={selectedSessionId ?? "None selected"}
        />
        <Row label="Device Filter" value={sessionDeviceFilter || "Not set"} />
      </AgapCard>

      <AgapCard className="mt-4">
        <Text className="text-[11px] uppercase tracking-[1px] text-[#8FAAD2]">
          Environment
        </Text>
        <Row label="App Mode" value={appMode} />
        <Row
          label="Backend"
          value={rootInfo?.environment ?? "Unknown environment"}
        />
        <Row
          label="Health"
          value={health?.status === "healthy" ? "Healthy" : "Needs check"}
        />
        <View className="mt-4">
          <AgapButton
            title="Refresh Service Status"
            variant="secondary"
            onPress={() => void refresh()}
          />
        </View>
      </AgapCard>

      <AgapCard className="mt-4">
        <Text className="text-[11px] uppercase tracking-[1px] text-[#8FAAD2]">
          Accessibility Defaults
        </Text>
        <Text className="mt-2 text-sm leading-6 text-[#A8C0E5]">
          Buttons maintain larger touch targets, charts use high-contrast
          colors, and content remains readable with dynamic text sizing.
        </Text>
        <View className="mt-4">
          <AgapButton
            title="Open Onboarding Guide"
            variant="secondary"
            onPress={() => navigation.navigate("Onboarding")}
          />
        </View>
      </AgapCard>
    </ScreenContainer>
  );
}
