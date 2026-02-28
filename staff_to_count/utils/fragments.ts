const fragment = `
      blocks {
            ... on AcfHeroBlock {
                  name
                  hero {
                        title
                  }
            }
            ... on AcfProductsBlock {
                  name
            }
            ... on AcfGalleryBlock {
                  name
                  blocksGallery {
                        images {
                              image {
                                    altText
                                    sourceUrl
                                    mediaDetails{
                                          height
                                          width
                                    }
                              }
                        }
                  }
            }
            ... on AcfAboutcenterBlock{
                  name
                  AboutCenter{
                        content
                        title
                        images{
                              image{
                                    altText
                                    sourceUrl
                              }
                        }
                  }
            }
            ... on AcfThreeparagraphsBlock {
                  name
                  blockThreeparagraphs {
                        firstimage {
                              altText
                              sourceUrl
                        }
                        secondimage {
                              altText
                              sourceUrl
                        }
                        fistparagraph
                        secondparagraph
                        thirdparagraph
                  }
            }
            ... on AcfContactformBlock{
                  name
            }
            ... on AcfCourseplanBlock {
                  name
                  blockCoursePlan {
                        title
                        content
                        days {
                              day {
                                    desc {
                                          shortdesc
                                          group {
                                                dni {
                                                      desc
                                                      title
                                                }
                                          }
                                    }
                                    title
                              }
                        }   
                  }
            }
            ... on AcfCourseformBlock {
                  name
                  blockCourseForm {
                        title
                  }
            }
            ... on AcfTextcontentBlock {
                  name
                  blockContent{
                        content
                        title
                  }
            }
            ... on AcfIconsandtitlesBlock {
                  name
                  blockIconsAndTitles {
                        title
                        iconsandtitles {
                              ikona {
                                    altText
                                    sourceUrl
                              }
                              title
                        }
                  }
            }
            ... on AcfAboutuscontentBlock {
                  name
                  blockAboutUsContent {
                        firstparagraph
                        secondparagraph
                        link
                        firstimage {
                              altText
                              sourceUrl
                        }
                        secondimage {
                              altText
                              sourceUrl
                        }
                        thirdimage{
                              altText
                              sourceUrl
                        }
                  }
            }
            ... on AcfThankyoupageBlock {
                  name
                  blockThankYou {
                    content
                    image {
                      altText
                      sourceUrl
                    }
                    title
                  }
                }
            ... on AcfLastestproductsBlock {
                  name
                  blockLastestProducts {
                        lastestproducts {
                          lastestproduct {
                            ... on SimpleProduct {
                              id
                              name
                              onSale
                              regularPrice
                              slug
                              image{
                                    altText
                                    sourceUrl
                                  }
                            }
                            ... on VariableProduct {
                                id
                              name
                              onSale
                              regularPrice
                              slug
                              image{
                                    altText
                                    sourceUrl
                                  }
                            }
                          }
                        }
                      }
            }
            ... on AcfThreeparagraphsBlock {
                  name
                  blockThreeparagraphs {
                        fistparagraph
                        secondparagraph
                        thirdparagraph
                        firstimage {
                              altText
                              sourceUrl
                        }
                        secondimage {
                              altText
                              sourceUrl
                        }
                  }
            }
            ... on AcfInstagramBlock {
                  name
            }
            ... on AcfImageBlock {
                  name
                  blockImage {
                        image {
                              altText
                              sourceUrl
                        }
                  }
            }
            ... on AcfCoursesBlock {
                  name
                  blockCourses {
                        title
                        content
                        link
                        kursy {
                              ... on Course {
                                    title
                                    slug
                                    courseInformations {
                                          people {
                                                max
                                                min
                                          }
                                          place
                                          price
                                    }
                                    featuredImage {
                                          node {
                                                altText
                                                sourceUrl
                                          } 
                                    }
                              }
                        }
                  }
            }
            ... on AcfSubheroBlock {
                  name
                  blockSubhero {
                        title
                        subtitle
                        image {
                              altText
                              sourceUrl
                        }
                  }
            }
            ... on AcfPriceBlock {
                  name
                  blockPrice {
                        prices {
                              price {
                                    pricetitle
                                    subtitle
                              }
                        }
                        subtitle
                        title
                  }
            }
            ... on AcfFaqBlock {
                  name
                  blockFaq {
                        backgroundimage {
                              altText
                              sourceUrl
                        }
                        title
                        link
                        questions {
                              question {
                                    answer
                                    title
                              }
                        }
                  }
            }
      }
`;
export default fragment;
