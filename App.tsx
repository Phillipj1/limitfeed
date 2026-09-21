import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
} from 'react-native';

type Platform = 'instagram' | 'tiktok' | 'youtube' | 'facebook';
type Limit = 'ALLOW' | 'LIMIT' | 'BLOCK';
type Topic = 'newsEvents' | 'politics' | 'gambling' | 'technology' | 'gaming';

interface Config {
  blockReels: boolean;
  blockShorts: boolean;
  blockTikTokFeed: boolean;
  blockSnapchatMedia: boolean;
  infiniteFeed: boolean;
  blockDMs: boolean;
  scheduleFilters: boolean;

  newsEvents: Limit;
  politics: Limit;
  gambling: Limit;
  technology: Limit;
  gaming: Limit;
}

type ToggleKey =
  | 'blockReels'
  | 'blockShorts'
  | 'blockTikTokFeed'
  | 'blockSnapchatMedia'
  | 'infiniteFeed'
  | 'blockDMs'
  | 'scheduleFilters';

interface CustomRule {
  keyword: string;
  action: 'LIMIT' | 'BLOCK';
}

const createDefault = (): Config => ({
  blockReels: true,
  blockShorts: true,
  blockTikTokFeed: true,
  blockSnapchatMedia: true,
  infiniteFeed: true,
  blockDMs: false,
  scheduleFilters: false,

  newsEvents: 'LIMIT',
  politics: 'LIMIT',
  gambling: 'BLOCK',
  technology: 'BLOCK',
  gaming: 'ALLOW',
});

export default function App() {
  const [tab, setTab] = useState<'dashboard' | 'settings'>('dashboard');
  const [platform, setPlatform] = useState<Platform>('instagram');
  const [override, setOverride] = useState(false);
  const [strictness, setStrictness] = useState<
    'Gentle' | 'Balanced' | 'Strict'
  >('Balanced');

  const [customRuleState, setCustomRuleState] = useState<'LIMIT' | 'BLOCK'>(
    'LIMIT'
  );

  const [customRuleInput, setCustomRuleInput] = useState('');

  const [customRules, setCustomRules] = useState<CustomRule[]>([]);

  const [configs, setConfigs] = useState<Record<Platform, Config>>({
    instagram: createDefault(),
    tiktok: createDefault(),
    youtube: createDefault(),
    facebook: createDefault(),
  });

  const cur = configs[platform];

  const toggle = (key: ToggleKey) => {
    setConfigs((p) => ({
      ...p,
      [platform]: {
        ...p[platform],
        [key]: !p[platform][key],
      },
    }));
  };

  const cycle = (key: Topic) => {
    const order: Limit[] = ['ALLOW', 'LIMIT', 'BLOCK'];
    const next = order[(order.indexOf(cur[key]) + 1) % order.length];

    setConfigs((p) => ({
      ...p,
      [platform]: {
        ...p[platform],
        [key]: next,
      },
    }));
  };

  const addCustomRule = () => {
    const keyword = customRuleInput.trim();

    if (!keyword) {
      return;
    }

    setCustomRules((currentRules) => [
      ...currentRules,
      {
        keyword,
        action: customRuleState,
      },
    ]);

    setCustomRuleInput('');
  };

  const removeCustomRule = (index: number) => {
    setCustomRules((currentRules) =>
      currentRules.filter((_, ruleIndex) => ruleIndex !== index)
    );
  };

  const updateCustomRuleAction = (
    index: number,
    action: 'LIMIT' | 'BLOCK'
  ) => {
    setCustomRules((currentRules) =>
      currentRules.map((rule, ruleIndex) =>
        ruleIndex === index
          ? {
              ...rule,
              action,
            }
          : rule
      )
    );
  };

  const Badge = ({ val }: { val: Limit }) => {
    let bg = '#DEF7EC';
    let txt = '#03543F';

    if (val === 'LIMIT') {
      bg = '#FEF08A';
      txt = '#713F12';
    }

    if (val === 'BLOCK') {
      bg = '#FDE8E8';
      txt = '#9B1C1C';
    }

    return (
      <View style={[s.bdg, { backgroundColor: bg }]}>
        <Text style={[s.bdgTxt, { color: txt }]}>{val}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.hdr}>
        <Text style={s.title}>FrontApp Clean</Text>

        <View style={s.nav}>
          <TouchableOpacity
            style={[s.btn, tab === 'dashboard' && s.btnAct]}
            onPress={() => setTab('dashboard')}
          >
            <Text style={s.btnTxt}>Dashboard</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[s.btn, tab === 'settings' && s.btnAct]}
            onPress={() => setTab('settings')}
          >
            <Text style={s.btnTxt}>Settings</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={s.pad} showsVerticalScrollIndicator={false}>
        {tab === 'dashboard' ? (
          <View>
            {/* EXPOSURE PROFILE */}
            <View style={s.prof}>
              <View style={s.row}>
                <Text style={s.profT}>🛡️ My Exposure Profile</Text>

                <TouchableOpacity
                  style={[s.ovr, override && s.ovrA]}
                  onPress={() => setOverride(!override)}
                >
                  <Text style={s.ovrT}>
                    {override ? '⏸️ 15m Pause' : 'Temporary Override'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={s.profSub}>Balanced Mode</Text>

              <View style={s.grid}>
                <View style={s.row}>
                  <Text style={s.gK}>Content exposure</Text>
                  <Text style={s.gV}>Moderate</Text>
                </View>

                <View style={s.row}>
                  <Text style={s.gK}>Infinite feeds</Text>
                  <Text style={s.gW}>Limited</Text>
                </View>

                <View style={s.row}>
                  <Text style={s.gK}>Short-form</Text>
                  <Text style={s.gA}>Blocked</Text>
                </View>
              </View>
            </View>

            {/* FILTER IMPACT */}
            <View style={s.card}>
              <Text style={s.cardT}>Today's Filter Impact</Text>

              <View style={s.metRow}>
                <View style={s.met}>
                  <View style={[s.metricDot, s.metricBlue]} />
                  <Text style={s.metN}>147</Text>
                  <Text style={s.metL}>Filtered</Text>
                </View>

                <View style={s.met}>
                  <View style={[s.metricDot, s.metricRed]} />
                  <Text style={[s.metN, s.metricRedText]}>83</Text>
                  <Text style={s.metL}>Hard Blocks</Text>
                </View>

                <View style={s.met}>
                  <View style={[s.metricDot, s.metricYellow]} />
                  <Text style={[s.metN, s.metricYellowText]}>25</Text>
                  <Text style={s.metL}>Limited</Text>
                </View>
              </View>

              <Text style={s.subH}>Top Filtered Categories</Text>

              <View style={s.chRow}>
                <View style={s.catIndicatorRed} />
                <Text style={s.chL}>Politics</Text>

                <View style={s.chTrk}>
                  <View style={[s.chBar, { width: '85%' }]} />
                </View>

                <Text style={s.chV}>85</Text>
              </View>

              <View style={s.chRow}>
                <View style={s.catIndicatorRed} />
                <Text style={s.chL}>Shorts</Text>

                <View style={s.chTrk}>
                  <View style={[s.chBar, { width: '60%' }]} />
                </View>

                <Text style={s.chV}>63</Text>
              </View>

              <View style={s.legendRow}>
                <View style={s.legendItem}>
                  <View style={[s.legendDot, s.metricYellow]} />
                  <Text style={s.legendText}>LIMIT</Text>
                </View>

                <View style={s.legendItem}>
                  <View style={[s.legendDot, s.metricRed]} />
                  <Text style={s.legendText}>BLOCK</Text>
                </View>
              </View>
            </View>

            {/* PLATFORM CONTEXT */}
            <Text style={s.subH}>Connected Platforms (Overrides)</Text>

            <Text style={s.platformHint}>
              Select a platform to customize its rules. Global rules still
              apply unless you create a platform-specific override.
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={s.pRow}
            >
              {(
                ['instagram', 'tiktok', 'youtube', 'facebook'] as Platform[]
              ).map((p) => (
                <TouchableOpacity
                  key={p}
                  style={[s.pCrd, platform === p && s.pCrdA]}
                  onPress={() => setPlatform(p)}
                >
                  <Text style={[s.pTxt, platform === p && s.pTxtA]}>
                    {p.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* FORMAT FILTERS */}
            <View style={s.card}>
              <Text style={s.innerH}>Format Filters</Text>

              <View style={s.sRow}>
                <Text style={s.sLbl}>Block Reels</Text>
                <Switch
                  value={cur.blockReels}
                  onValueChange={() => toggle('blockReels')}
                />
              </View>

              <View style={s.sRow}>
                <Text style={s.sLbl}>Block Shorts</Text>
                <Switch
                  value={cur.blockShorts}
                  onValueChange={() => toggle('blockShorts')}
                />
              </View>

              <View style={s.sRow}>
                <View style={s.labelGroup}>
                  <Text style={s.sLbl}>Block TikTok Video Stream</Text>
                  <Text style={s.sSub}>
                    Prevent the primary TikTok video feed
                  </Text>
                </View>

                <Switch
                  value={cur.blockTikTokFeed}
                  onValueChange={() => toggle('blockTikTokFeed')}
                />
              </View>

              <View style={s.sRow}>
                <View style={s.labelGroup}>
                  <Text style={s.sLbl}>Block Snapchat Spotlight</Text>
                  <Text style={s.sSub}>
                    Restrict Snapchat's short-form media surface
                  </Text>
                </View>

                <Switch
                  value={cur.blockSnapchatMedia}
                  onValueChange={() => toggle('blockSnapchatMedia')}
                />
              </View>

              {/* CONTENT TOPICS */}
              <Text style={[s.innerH, { marginTop: 12 }]}>
                Content Topics (Tap to cycle)
              </Text>

              {(
                [
                  'newsEvents',
                  'politics',
                  'gambling',
                  'technology',
                  'gaming',
                ] as Topic[]
              ).map((t) => (
                <TouchableOpacity
                  key={t}
                  style={s.sRow}
                  onPress={() => cycle(t)}
                >
                  <Text style={s.sLbl}>
                    {t === 'newsEvents'
                      ? 'News & Current Events'
                      : t.charAt(0).toUpperCase() + t.slice(1)}
                  </Text>

                  <Badge val={cur[t]} />
                </TouchableOpacity>
              ))}

              {/* DISCOVERY */}
              <Text style={[s.innerH, { marginTop: 12 }]}>
                Discovery & Interactivity
              </Text>

              <View style={s.sRow}>
                <Text style={s.sLbl}>Limit Infinite Feed</Text>

                <Switch
                  value={cur.infiniteFeed}
                  onValueChange={() => toggle('infiniteFeed')}
                />
              </View>

              <View style={s.sRow}>
                <Text style={s.sLbl}>Block Incoming DMs</Text>

                <Switch
                  value={cur.blockDMs}
                  onValueChange={() => toggle('blockDMs')}
                />
              </View>

              {/* SCHEDULE */}
              <View style={s.scheduleBox}>
                <View style={s.scheduleIcon}>
                  <Text>🕒</Text>
                </View>

                <View style={s.scheduleText}>
                  <Text style={s.scheduleTitle}>Schedule Filters</Text>
                  <Text style={s.scheduleSub}>
                    Automatically change your filtering mode at specific times.
                  </Text>
                </View>

                <Switch
                  value={cur.scheduleFilters}
                  onValueChange={() => toggle('scheduleFilters')}
                />
              </View>

              {cur.scheduleFilters && (
                <TouchableOpacity style={s.scheduleRow}>
                  <View>
                    <Text style={s.scheduleRowTitle}>
                      Nighttime Hard Lockdown
                    </Text>
                    <Text style={s.scheduleRowSub}>10:00 PM → 7:00 AM</Text>
                  </View>

                  <Text style={s.chevron}>›</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* CUSTOM RULES */}
            <View style={s.card}>
              <Text style={s.cardT}>Custom Rules Engine</Text>

              <Text style={s.customSub}>
                Add keywords or phrases and decide whether they should be
                limited or completely blocked.
              </Text>

              <TextInput
                style={s.mInp}
                placeholder="Add custom target words..."
                placeholderTextColor="#888"
                value={customRuleInput}
                onChangeText={setCustomRuleInput}
                onSubmitEditing={addCustomRule}
              />

              <View style={s.ruleSelect}>
                <Text style={s.ruleSelectLabel}>New rule action:</Text>

                <View style={s.ruleActions}>
                  <TouchableOpacity
                    style={[
                      s.ruleAction,
                      customRuleState === 'LIMIT' && s.ruleActionLimit,
                    ]}
                    onPress={() => setCustomRuleState('LIMIT')}
                  >
                    <Text
                      style={[
                        s.ruleActionText,
                        customRuleState === 'LIMIT' &&
                          s.ruleActionTextActive,
                      ]}
                    >
                      LIMIT
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      s.ruleAction,
                      customRuleState === 'BLOCK' && s.ruleActionBlock,
                    ]}
                    onPress={() => setCustomRuleState('BLOCK')}
                  >
                    <Text
                      style={[
                        s.ruleActionText,
                        customRuleState === 'BLOCK' &&
                          s.ruleActionTextActive,
                      ]}
                    >
                      BLOCK
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={s.plusBtn} onPress={addCustomRule}>
                    <Text style={s.plusBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={s.customRuleList}>
                {customRules.map((rule, index) => (
                  <View
                    style={s.customRuleRow}
                    key={`${rule.keyword}-${index}`}
                  >
                    <Text style={s.customRuleKeyword}>"{rule.keyword}"</Text>

                    <View style={s.customRuleActions}>
                      <TouchableOpacity
                        style={[
                          s.savedRuleAction,
                          rule.action === 'LIMIT' && s.savedRuleLimit,
                        ]}
                        onPress={() => updateCustomRuleAction(index, 'LIMIT')}
                      >
                        <Text
                          style={[
                            s.savedRuleActionText,
                            rule.action === 'LIMIT' &&
                              s.savedRuleActionTextActive,
                          ]}
                        >
                          LIMIT
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          s.savedRuleAction,
                          rule.action === 'BLOCK' && s.savedRuleBlock,
                        ]}
                        onPress={() => updateCustomRuleAction(index, 'BLOCK')}
                      >
                        <Text
                          style={[
                            s.savedRuleActionText,
                            rule.action === 'BLOCK' &&
                              s.savedRuleActionTextActive,
                          ]}
                        >
                          BLOCK
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={s.savedRuleRemove}
                        onPress={() => removeCustomRule(index)}
                      >
                        <Text style={s.savedRuleRemoveText}>×</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            {/* FILTER DATABASE STATUS */}
            <View style={s.syncCard}>
              <View style={s.syncLeft}>
                <View style={s.syncDot} />

                <View>
                  <Text style={s.syncTitle}>Filters updated: Just Now</Text>

                  <Text style={s.syncSub}>Local rule database · v1.0.4</Text>
                </View>
              </View>

              <Text style={s.syncStatus}>CURRENT</Text>
            </View>
          </View>
        ) : (
          /* SETTINGS */
          <View>
            <View style={s.card}>
              <Text style={s.cardT}>Global Policy Matrix</Text>

              <Text style={s.settingsDesc}>
                Global rules define your default exposure policy across
                connected platforms. Platform overrides can customize
                individual services.
              </Text>

              <Text style={s.innerH}>Filtering Strictness</Text>

              <View style={s.sldTrk}>
                {(['Gentle', 'Balanced', 'Strict'] as const).map((m) => (
                  <TouchableOpacity
                    key={m}
                    style={[s.sldN, strictness === m && s.sldNA]}
                    onPress={() => setStrictness(m)}
                  >
                    <Text style={[s.sldNT, strictness === m && s.sldNTA]}>
                      {m}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={s.globalStatus}>
                <View style={s.syncDot} />

                <View>
                  <Text style={s.globalStatusTitle}>
                    Rule database current
                  </Text>

                  <Text style={s.globalStatusSub}>
                    Version 1.0.4 · Updated just now
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  pad: {
    flex: 1,
    paddingHorizontal: 14,
  },

  hdr: {
    padding: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginBottom: 6,
  },

  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 10,
  },

  nav: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 4,
  },

  btn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
  },

  btnAct: {
    backgroundColor: '#FFFFFF',
    elevation: 1,
  },

  btnTxt: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },

  prof: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 14,
    marginTop: 8,
    marginBottom: 14,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  profT: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },

  ovr: {
    backgroundColor: '#334155',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },

  ovrA: {
    backgroundColor: '#EF4444',
  },

  ovrT: {
    color: '#F1F5F9',
    fontSize: 11,
    fontWeight: '600',
  },

  profSub: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
    marginBottom: 10,
  },

  grid: {
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 8,
    gap: 4,
  },

  gK: {
    color: '#94A3B8',
    fontSize: 12,
  },

  gV: {
    color: '#F1F5F9',
    fontSize: 12,
    fontWeight: '600',
  },

  gW: {
    color: '#FDE047',
    fontSize: 12,
    fontWeight: '600',
  },

  gA: {
    color: '#FCA5A5',
    fontSize: 12,
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  cardT: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },

  metRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 12,
  },

  met: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },

  metricDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginBottom: 4,
  },

  metricBlue: {
    backgroundColor: '#2563EB',
  },

  metricRed: {
    backgroundColor: '#EF4444',
  },

  metricYellow: {
    backgroundColor: '#EAB308',
  },

  metricRedText: {
    color: '#DC2626',
  },

  metricYellowText: {
    color: '#CA8A04',
  },

  metN: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2563EB',
  },

  metL: {
    fontSize: 10,
    fontWeight: '500',
    color: '#64748B',
    marginTop: 2,
  },

  subH: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    textTransform: 'uppercase',
    marginBottom: 6,
  },

  chRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  catIndicatorRed: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#EF4444',
    marginRight: 5,
  },

  chL: {
    width: 65,
    fontSize: 11,
    color: '#475569',
  },

  chTrk: {
    flex: 1,
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
  },

  chBar: {
    height: '100%',
    backgroundColor: '#2563EB',
  },

  chV: {
    width: 20,
    textAlign: 'right',
    fontSize: 11,
    color: '#64748B',
  },

  legendRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 8,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  legendText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#64748B',
  },

  platformHint: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 8,
    lineHeight: 16,
  },

  pRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },

  pCrd: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 16,
    marginRight: 6,
  },

  pCrdA: {
    backgroundColor: '#2563EB',
  },

  pTxt: {
    fontWeight: '700',
    fontSize: 11,
    color: '#374151',
  },

  pTxtA: {
    color: '#FFFFFF',
  },

  innerH: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
    textTransform: 'uppercase',
    marginBottom: 6,
  },

  sRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },

  sLbl: {
    fontSize: 14,
    color: '#374151',
  },

  labelGroup: {
    flex: 1,
    paddingRight: 10,
  },

  sSub: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
  },

  bdg: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    minWidth: 70,
    alignItems: 'center',
  },

  bdgTxt: {
    fontSize: 10,
    fontWeight: '700',
  },

  /* SCHEDULE */

  scheduleBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  scheduleIcon: {
    width: 30,
    height: 30,
    borderRadius: 7,
    backgroundColor: '#E0E7FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },

  scheduleText: {
    flex: 1,
    paddingRight: 8,
  },

  scheduleTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },

  scheduleSub: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 14,
  },

  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    marginTop: 6,
    padding: 10,
    borderRadius: 7,
  },

  scheduleRowTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },

  scheduleRowSub: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },

  chevron: {
    fontSize: 22,
    color: '#94A3B8',
  },

  /* CUSTOM RULES */

  customSub: {
    fontSize: 11,
    color: '#64748B',
    lineHeight: 16,
    marginBottom: 10,
  },

  mInp: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    padding: 8,
    fontSize: 12,
    color: '#334155',
  },

  mInpP: {
    color: '#94A3B8',
    fontSize: 12,
  },

  ruleSelect: {
    marginTop: 8,
    padding: 8,
    backgroundColor: '#F8FAFC',
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  ruleSelectLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 6,
  },

  ruleActions: {
    flexDirection: 'row',
    gap: 6,
  },

  ruleAction: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 7,
    borderRadius: 5,
    backgroundColor: '#E2E8F0',
  },

  ruleActionLimit: {
    backgroundColor: '#FEF08A',
  },

  ruleActionBlock: {
    backgroundColor: '#FDE8E8',
  },

  ruleActionText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
  },

  ruleActionTextActive: {
    color: '#334155',
  },

  plusBtn: {
    width: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: '#2563EB',
  },

  plusBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  pWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 8,
  },

  pill: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  pT: {
    fontSize: 11,
    color: '#334155',
  },

  limitText: {
    color: '#713F12',
    fontWeight: '600',
  },

  blockText: {
    color: '#9B1C1C',
    fontWeight: '600',
  },

  /* SYNC STATUS */

  syncCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 11,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  syncLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  syncDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
    marginRight: 8,
  },

  syncTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#334155',
  },

  syncSub: {
    fontSize: 9,
    color: '#94A3B8',
    marginTop: 2,
  },

  syncStatus: {
    fontSize: 9,
    fontWeight: '800',
    color: '#16A34A',
  },

  /* SETTINGS */

  settingsDesc: {
    fontSize: 11,
    color: '#64748B',
    lineHeight: 16,
    marginBottom: 14,
  },

  sldTrk: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 6,
    padding: 2,
  },

  sldN: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 4,
  },

  sldNA: {
    backgroundColor: '#1E293B',
  },

  sldNT: {
    fontSize: 12,
    color: '#475569',
  },

  sldNTA: {
    color: '#FFFFFF',
  },

  globalStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    padding: 10,
    backgroundColor: '#F0FDF4',
    borderRadius: 7,
  },

  globalStatusTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#166534',
  },

  globalStatusSub: {
    fontSize: 9,
    color: '#65A30D',
    marginTop: 2,
  },

  customRuleList: {
    marginTop: 8,
    gap: 6,
  },

  customRuleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: '#F8FAFC',
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  customRuleKeyword: {
    flex: 1,
    fontSize: 11,
    color: '#334155',
    fontWeight: '500',
  },

  customRuleActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  savedRuleAction: {
    minWidth: 58,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 5,
    backgroundColor: '#E2E8F0',
  },

  savedRuleLimit: {
    backgroundColor: '#FEF08A',
  },

  savedRuleBlock: {
    backgroundColor: '#FDE8E8',
  },

  savedRuleActionText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#64748B',
  },

  savedRuleActionTextActive: {
    color: '#334155',
  },

  savedRuleRemove: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: '#F1F5F9',
  },

  savedRuleRemoveText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#64748B',
  },
});