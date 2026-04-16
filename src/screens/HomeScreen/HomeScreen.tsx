import { TextInput, Text, View, FlatList, Image, TouchableOpacity, Touchable, ActivityIndicator } from 'react-native'
import React, { useState, useEffect, use, useCallback } from 'react'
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

    const renderProductItem = useCallback((item: any) => {
        const product = item?.item?.images?.[0];
        return (
            <View style={styles.productItemContainer}>
                <Image source={{ uri: product }} style={styles.productImage} resizeMode="cover" />
                <View style={styles.productDetails}>
                    <Text style={styles.productTitle}>{item?.item?.title}</Text>
                    <View style={styles.productBrand}>
                        <Text style={styles.productBrandText}>{item?.item?.brand || "-"}</Text>
                    </View>
                </View>
                <Text style={styles.productDescription}>{item?.item?.description}</Text>
                <View style={styles.productDetails}>
                    <Text style={styles.productPrice}>$ {item?.item?.price}</Text>
                    <Text style={styles.productStock}>{item?.item?.discountPercentage} %</Text>
                </View>
                <View style={styles.productManageView}>
                    <View style={styles.quantityView}>
                        <TouchableOpacity activeOpacity={1} style={styles.plusButton} onPress={() => increaseQuantity("plus", item?.item?.id)}>
                            <Text style={styles.iconStyle}>+</Text>
                        </TouchableOpacity>

                        <Text style={styles.quantityText}>{getQuantity(item?.item?.id)}</Text>

                        <TouchableOpacity activeOpacity={1} style={styles.minusButton} onPress={() => increaseQuantity("minus", item?.item?.id)}>
                            <Text style={styles.iconStyle}>-</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.addCartButtonView}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => addCart(item)}>
                            <Text style={styles.addCartButtonText}>Add to Cart</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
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

                <View style={styles.searchContainer}>
                    <TextInput 
                        placeholder="Search products..."
                        value={searchText}
                        onChangeText={setSearchText}
                        style={styles.searchInput}
                    />

                    <TouchableOpacity activeOpacity={0.8} onPress={handleFilterPress}>
                        <Image 
                            source={require('../../assets/Filter.jpg')}
                            style={styles.searchIcon}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>
                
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
                <View style={styles.sortView}>
                    <View style={styles.sortHeader}>
                        <Text style={styles.sortTitle}>Sort by Price</Text>
                        <TouchableOpacity style={styles.closeButton} activeOpacity={0.7} onPress={closeButton}>
                            <Text style={styles.closeIcon}>X</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.sortOptionsContainer}>
                        <TouchableOpacity style={styles.sortOption} activeOpacity={0.8} onPress={() => sortProduct("LowToHigh")}>
                            <Text style={styles.sortOptionText}>Low to High</Text>  
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.sortOption} activeOpacity={0.8} onPress={() => sortProduct("HighToLow")}>
                            <Text style={styles.sortOptionText}>High to Low</Text>  
                        </TouchableOpacity>
                    </View>
                </View>
            </ModalContainer>
        </StatusbarContainer>
    )
}

export default HomeScreen