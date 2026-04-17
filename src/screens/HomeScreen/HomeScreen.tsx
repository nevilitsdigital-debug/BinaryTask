import { Text, View, FlatList, ActivityIndicator } from 'react-native'
import React, { useState, useEffect, useCallback } from 'react'
import StatusbarContainer from '../../component/statusbar/StatusbarContainer'
import { styles } from './HomeScreen.Styles'
import { useDispatch, useSelector } from 'react-redux'
import { makeAuthenticatedGetRequest } from '../../config/axios'
import { showError, showSuccess } from '../../messageHelper/Helper'
import { setAddCartProduct, setProductList, updateProductQuantity } from '../../slice/dealSlice'
import Header from '../../component/Header/Header'
import Loader from '../../component/loader/Loader'
import ModalContainer from '../../component/Modal/ModalContainer'
import { useNavigation } from '@react-navigation/native'
import HomeSearchBar from '../../component/Home/HomeSearchBar'
import HomeProductItem from '../../component/Home/HomeProductItem'
import HomeSortModalContent from '../../component/Home/HomeSortModalContent'

const HomeScreen = () => {
    const PAGE_SIZE = 20;

    const dispatch = useDispatch();
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [searchText, setSearchText] = useState("");
    const {productList, productQuantities} = useSelector((state: any) => state.deal);
    const [data, setData] = useState(productList);
    const [priceModal, setPriceModal] = useState(false);
    const [skip, setSkip] = useState(0);
    const [totalProducts, setTotalProducts] = useState(0);

    const fetchProducts = async(isLoadMore = false) => {
        if(isLoadMore && (loadingMore || loading || productList?.length >= totalProducts)) {
            return;
        }

        const nextSkip = isLoadMore ? skip + PAGE_SIZE : 0;

        try {
            if(isLoadMore) {
                setLoadingMore(true);
            }
            else {
                setLoading(true);
            }

            const response: any = await dispatch(makeAuthenticatedGetRequest(`products?limit=${PAGE_SIZE}&skip=${nextSkip}`));
            if(response?.data) {
                const newProducts = response?.data?.products || [];
                const mergedProducts = isLoadMore ? [...productList, ...newProducts] : newProducts;
                const uniqueProducts = mergedProducts.filter((item: any, index: number, array: any[]) => {
                    return index == array.findIndex((product: any) => product?.id === item?.id);
                });

                dispatch(setProductList(uniqueProducts))
                setTotalProducts(response?.data?.total || 0);
                setSkip(nextSkip);
            }
            else {
                dispatch(setProductList([]))
                setTotalProducts(0);
                setSkip(0);
            }
        }
        catch (error) {
            showError("Error", error?.error?.message || "Something went wrong while fetching products");
        }
        finally {
            if(isLoadMore) {
                setLoadingMore(false);
            }
            else {
                setLoading(false);
            }
        }
    }

    useEffect(() => {
        fetchProducts(false);
    }, [])

    useEffect(() => {
        if(searchText) {
            const filteredProducts = productList.filter((product: any) => {
                return product?.title?.toLowerCase()?.includes(searchText?.toLowerCase());
            });

            console.log("Filtered Products", filteredProducts);
            setData(filteredProducts);
        }
        else {
            setData(productList);
        }

    }, [searchText, productList]);

    const addCart = useCallback((item: any) => {
        dispatch(setAddCartProduct(item?.item))
        showSuccess("Product added to cart successfully");
    }, [dispatch]);

    const increaseQuantity = useCallback((type: string, productId: string | number) => {
        dispatch(updateProductQuantity({ type, productId }));
    }, [dispatch]);

    const getQuantity = useCallback((productId: string | number) => {
        return productQuantities?.[String(productId)] || 1;
    }, [productQuantities]);

    const renderProductItem = useCallback(({ item }: any) => {
        return (
            <HomeProductItem
                item={item}
                quantity={getQuantity(item?.id)}
                onIncrease={(productId) => increaseQuantity("plus", productId)}
                onDecrease={(productId) => increaseQuantity("minus", productId)}
                onAddCart={() => addCart({ item })}
            />
        )
    }, [addCart, getQuantity, increaseQuantity]);

    const handleFilterPress = () => {
        setPriceModal(true);
    }

    const closeButton = () => {
        setPriceModal(false);
    }

    const sortProduct = (type: string) => {
        console.log("Sorting by price", type);
        let sortedData = [...data];
        if(type == "LowToHigh") {
            sortedData.sort((a, b) => a?.price - b?.price);
        }
        else {
            sortedData.sort((a, b) => b?.price - a?.price);
        }
        console.log("Sorted Data", sortedData);
        setData(sortedData);
        setPriceModal(false);
    }

    const handleLoadMore = () => {
        if(searchText?.trim()) {
            return;
        }
        fetchProducts(true);
    }

    const handleUserPress = () => {
        navigation.navigate('OrderSummery' as never);
    }

    console.log("data", data)

    return (
        <StatusbarContainer>
            <View style={styles.container}>
                <Header title='Home' showCartIcon={true} showUserIcon={true} handleUserPress={handleUserPress} />

                <HomeSearchBar
                    searchText={searchText}
                    onSearchTextChange={setSearchText}
                    onFilterPress={handleFilterPress}
                />
                
                <View style={{flex: 1, padding: 10}}>
                {
                    loading ? <Loader fullScreen={false} /> : 
                        <FlatList 
                            data={data}
                            renderItem={renderProductItem}
                            keyExtractor={(item) => item?.id}
                            onEndReached={handleLoadMore}
                            onEndReachedThreshold={0.4}
                            ListEmptyComponent={() => (
                                <View style={styles.noDataContainer}>
                                    <Text style={styles.noDataText}>No items found</Text>
                                </View>
                            )}
                            ListFooterComponent={() => (
                                loadingMore ? (
                                    <View style={{ paddingVertical: 12 }}>
                                        <ActivityIndicator size="small" />
                                    </View>
                                ) : null
                            )}
                        />
                }
                </View>
            </View>

            <ModalContainer modalVisible={priceModal} onRequestClose={() => setPriceModal(false)}>
                <HomeSortModalContent onClose={closeButton} onSortPress={sortProduct} />
            </ModalContainer>
        </StatusbarContainer>
    )
}

export default HomeScreen