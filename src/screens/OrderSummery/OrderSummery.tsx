import { View, Text, SectionList, Image } from 'react-native';
import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import StatusbarContainer from '../../component/statusbar/StatusbarContainer';
import Header from '../../component/Header/Header';
import styles from './OrderSummery.styles';

const formatSectionTitle = (dateKey: string) => {
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return dateKey;
  }
  const [y, m, d] = parts;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const formatTime = (iso: string) => {
  try {
    return new Date(iso).toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
};

type OrderSection = {
  title: string;
  dateKey: string;
  data: any[];
};

const OrderSummery = () => {
  const orders = useSelector((state: any) => state.deal?.orders) || [];

  const sections: OrderSection[] = useMemo(() => {
    const byDate: Record<string, any[]> = {};
    (orders as any[]).forEach((order) => {
      const key =
        order?.dateKey ||
        (typeof order?.placedAt === 'string'
          ? order.placedAt.slice(0, 10)
          : 'unknown');
      if (!byDate[key]) {
        byDate[key] = [];
      }
      byDate[key].push(order);
    });

    const sortedKeys = Object.keys(byDate).sort((a, b) =>
      b.localeCompare(a),
    );

    return sortedKeys.map((dateKey) => ({
      title: formatSectionTitle(dateKey),
      dateKey,
      data: byDate[dateKey],
    }));
  }, [orders]);

  const renderOrder = ({ item: order }: { item: any }) => {
    const address = order?.address || {};
    const addressLines = [
      address.fullName,
      address.phone,
      [address.addressLine1, address.addressLine2].filter(Boolean).join(', '),
      [address.city, address.state, address.postalCode].filter(Boolean).join(', '),
      address.country,
    ]
      .filter(Boolean)
      .join('\n');

    return (
      <View style={styles.orderCard}>
        <View style={styles.orderMetaRow}>
          <Text style={styles.orderIdText} numberOfLines={1}>
            {order?.id}
          </Text>
          <Text style={styles.orderTimeText}>
            {formatTime(order?.placedAt)}
          </Text>
        </View>
        <Text style={styles.orderTotalText}>
          Total: ${Number(order?.totalPrice || 0).toFixed(2)} ·{' '}
          {order?.itemCount ?? 0} item(s)
        </Text>

        {(order?.items || []).map((line: any, index: number) => (
          <View
            key={`${order?.id}-${line?.productId}-${index}`}
            style={styles.itemRow}
          >
            {line?.imageUri ? (
              <Image
                source={{ uri: line.imageUri }}
                style={styles.itemThumb}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.itemThumb} />
            )}
            <View style={styles.itemBody}>
              <Text style={styles.itemTitle} numberOfLines={2}>
                {line?.title}
              </Text>
              <Text style={styles.itemMeta}>
                Qty {line?.quantity} × ${Number(line?.price || 0).toFixed(2)}
              </Text>
            </View>
            <Text style={styles.itemLineTotal}>
              ${Number(line?.lineTotal || 0).toFixed(2)}
            </Text>
          </View>
        ))}

        {addressLines ? (
          <View style={styles.addressBlock}>
            <Text style={styles.addressLabel}>Ship to</Text>
            <Text style={styles.addressText}>{addressLines}</Text>
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <StatusbarContainer>
      <View style={styles.container}>
        <Header showBackButton title="Order Summary" />
        <SectionList
          sections={sections}
          keyExtractor={(item) => String(item?.id)}
          renderItem={renderOrder}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionHeaderText}>{section.title}</Text>
            </View>
          )}
          contentContainerStyle={
            sections.length === 0 ? { flexGrow: 1 } : styles.listContent
          }
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyText}>
                No orders yet. Complete checkout to see your orders here,
                grouped by date.
              </Text>
            </View>
          }
          stickySectionHeadersEnabled={false}
        />
      </View>
    </StatusbarContainer>
  );
};

export default OrderSummery;
