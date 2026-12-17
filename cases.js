const cases = {
    "40-8": {
        "receipt": {
            "cash": 140,
            "debits": {
                "A": 40
            }
        },
        "after": {
            "A": 20,
            "B": 120
        },
        "refund": {
            "restored": 40,
            "expired": 0
        },
        "final": {
            "A": 60,
            "B": 120
        }
    },
    "40-10": {
        "receipt": {
            "cash": 140,
            "debits": {
                "A": 40
            }
        },
        "after": {
            "A": 20,
            "B": 120
        },
        "refund": {
            "restored": 0,
            "expired": 40
        },
        "final": {
            "B": 120
        }
    },
    "40-16": {
        "receipt": {
            "cash": 140,
            "debits": {
                "A": 40
            }
        },
        "after": {
            "A": 20,
            "B": 120
        },
        "refund": {
            "restored": 0,
            "expired": 40
        },
        "final": {
            "B": 120,
            "C": 50
        }
    },
    "40-30": {
        "receipt": {
            "cash": 140,
            "debits": {
                "A": 40
            }
        },
        "after": {
            "A": 20,
            "B": 120
        },
        "refund": {
            "restored": 0,
            "expired": 40
        },
        "final": {
            "C": 50
        }
    },
    "100-8": {
        "receipt": {
            "cash": 80,
            "debits": {
                "A": 60,
                "B": 40
            }
        },
        "after": {
            "A": 0,
            "B": 80
        },
        "refund": {
            "restored": 100,
            "expired": 0
        },
        "final": {
            "A": 60,
            "B": 120
        }
    },
    "100-10": {
        "receipt": {
            "cash": 80,
            "debits": {
                "A": 60,
                "B": 40
            }
        },
        "after": {
            "A": 0,
            "B": 80
        },
        "refund": {
            "restored": 40,
            "expired": 60
        },
        "final": {
            "B": 120
        }
    },
    "100-16": {
        "receipt": {
            "cash": 80,
            "debits": {
                "A": 60,
                "B": 40
            }
        },
        "after": {
            "A": 0,
            "B": 80
        },
        "refund": {
            "restored": 40,
            "expired": 60
        },
        "final": {
            "B": 120,
            "C": 50
        }
    },
    "100-30": {
        "receipt": {
            "cash": 80,
            "debits": {
                "A": 60,
                "B": 40
            }
        },
        "after": {
            "A": 0,
            "B": 80
        },
        "refund": {
            "restored": 0,
            "expired": 100
        },
        "final": {
            "C": 50
        }
    },
    "180-8": {
        "receipt": {
            "cash": 0,
            "debits": {
                "A": 60,
                "B": 120
            }
        },
        "after": {
            "A": 0,
            "B": 0
        },
        "refund": {
            "restored": 180,
            "expired": 0
        },
        "final": {
            "A": 60,
            "B": 120
        }
    },
    "180-10": {
        "receipt": {
            "cash": 0,
            "debits": {
                "A": 60,
                "B": 120
            }
        },
        "after": {
            "A": 0,
            "B": 0
        },
        "refund": {
            "restored": 120,
            "expired": 60
        },
        "final": {
            "B": 120
        }
    },
    "180-16": {
        "receipt": {
            "cash": 0,
            "debits": {
                "A": 60,
                "B": 120
            }
        },
        "after": {
            "A": 0,
            "B": 0
        },
        "refund": {
            "restored": 120,
            "expired": 60
        },
        "final": {
            "B": 120,
            "C": 50
        }
    },
    "180-30": {
        "receipt": {
            "cash": 0,
            "debits": {
                "A": 60,
                "B": 120
            }
        },
        "after": {
            "A": 0,
            "B": 0
        },
        "refund": {
            "restored": 0,
            "expired": 180
        },
        "final": {
            "C": 50
        }
    }
};
