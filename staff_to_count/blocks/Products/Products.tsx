import React, { useEffect, useState } from "react";
import { IProps } from "./Products.model";
import Product from "@/components/Product";
import Container from "@/components/Global/Container";
import styles from "./Products.module.scss";
import { motion } from "framer-motion";

const Products: React.FC<IProps> = ({ products }) => {
    return (
        <Container className={styles.productContainer}>
            {products.length === 0 ? (
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 40 }}
                >
                    Nie mamy tego
                </motion.h1>
            ) : (
                products
                    ?.sort((a: any, b: any) => {
                        return a?.node?.menuOrder - b?.node?.menuOrder;
                    })
                    ?.map((products: any, index: number) => {
                        return (
                            <motion.div
                                viewport={{ once: true }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                                exit={{ opacity: 0, y: 40 }}
                                initial={{ opacity: 0, y: 40 }}
                                key={products.node.id}
                            >
                                <Product
                                    image={products.node.image}
                                    name={products.node.name}
                                    price={products.node.price}
                                    slug={products.node.slug}
                                />
                            </motion.div>
                        );
                    })
            )}
        </Container>
    );
};
export default Products;
